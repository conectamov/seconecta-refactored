"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookmarkCheck } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuthentication } from "@/components/auth/authentication-provider";
import { recommendationApiEnabled, studentApiEnabled } from "@/services/feature-flags";
import { apiRequest } from "@/services/seconecta-browser-api";
import type { OpportunityJourney } from "@/types/opportunity-journey";
import type { StudentOpportunityRelationshipApi } from "@/types/seconecta-api";

const STORAGE_KEY = "seconecta:saved-opportunities:v1";
const LEGACY_STORAGE_KEY = "seconecta:opportunity-journeys";
export type JourneyOpportunityRef = { id: number; title: string; officialUrl?: string };

type SavedOpportunitiesContextValue = {
  journeys: OpportunityJourney[];
  ready: boolean;
  getJourney: (opportunityId: number) => OpportunityJourney | undefined;
  isSaved: (opportunityId: number) => boolean;
  saveOpportunity: (opportunity: JourneyOpportunityRef) => void;
  startJourney: (opportunity: JourneyOpportunityRef) => void;
  removeJourney: (opportunityId: number) => void;
  markOfficialVisit: (opportunityId: number) => void;
};

const SavedOpportunitiesContext = createContext<SavedOpportunitiesContextValue | null>(null);

function readSaved(): OpportunityJourney[] {
  try {
    const current = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as OpportunityJourney[];
    if (current.length) return current.filter((item) => Number.isFinite(item.opportunityId));
    const legacy = JSON.parse(window.localStorage.getItem(LEGACY_STORAGE_KEY) ?? "[]") as Array<{ opportunityId?: number; savedAt?: string; createdAt?: string }>;
    return legacy.filter((item): item is typeof item & { opportunityId: number } => Number.isFinite(item.opportunityId)).map((item) => ({ opportunityId: item.opportunityId, savedAt: item.savedAt ?? item.createdAt ?? new Date().toISOString() }));
  } catch { return []; }
}

function fromRelationship(item: StudentOpportunityRelationshipApi): OpportunityJourney {
  return { opportunityId: item.opportunityId, savedAt: item.createdAt, version: item.version, stage: item.stage };
}

function persistAnonymous(items: OpportunityJourney[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.map(({ opportunityId, savedAt }) => ({ opportunityId, savedAt }))));
}

async function recordBehavior(eventType: string, opportunityId: number, idempotencyKey: string) {
  if (!recommendationApiEnabled) return;
  await apiRequest("students/me/recommendations/events", {
    method: "POST",
    body: JSON.stringify({ event_type: eventType, source_channel: "website", idempotency_key: idempotencyKey, opportunity_id: opportunityId }),
  }).catch(() => undefined);
}

export function OpportunityJourneyProvider({ children }: { children: React.ReactNode }) {
  const { ready: authReady, session } = useAuthentication();
  const [journeys, setJourneys] = useState<OpportunityJourney[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const hydrate = useCallback(async () => {
    if (!authReady) return;
    if (!studentApiEnabled || !session) {
      const local = readSaved(); setJourneys(local); setReady(true); return;
    }
    setReady(false);
    const anonymous = readSaved();
    try {
      if (anonymous.length) {
        const fingerprint = anonymous.map((item) => item.opportunityId).sort((a, b) => a - b).join("-");
        const key = `seconecta:anonymous-import:${fingerprint}`;
        const importId = window.localStorage.getItem(key) ?? window.crypto.randomUUID();
        window.localStorage.setItem(key, importId);
        await apiRequest("students/me/opportunity-relationships/import", {
          method: "POST",
          body: JSON.stringify({ importId, relationships: anonymous.map((item) => ({ opportunityId: item.opportunityId, modelId: "application", objective: "following", priority: "medium" })) }),
        });
        persistAnonymous([]);
        window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      }
      const result = await apiRequest<{ data: StudentOpportunityRelationshipApi[] }>("students/me/opportunity-relationships");
      setJourneys(result.data.filter((item) => item.saved && !item.archived).map(fromRelationship));
    } catch {
      setToast("Não foi possível sincronizar sua Jornada agora.");
      setJourneys([]);
    } finally { setReady(true); }
  }, [authReady, session]);

  useEffect(() => { void hydrate(); }, [hydrate]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(null), 2600); return () => window.clearTimeout(timer); }, [toast]);

  const saveOpportunity = useCallback((opportunity: JourneyOpportunityRef) => {
    if (journeys.some((item) => item.opportunityId === opportunity.id)) return;
    const optimistic = { opportunityId: opportunity.id, savedAt: new Date().toISOString() };
    setJourneys((current) => [...current, optimistic]); setToast("Oportunidade salva na sua Jornada.");
    if (!studentApiEnabled || !session) { persistAnonymous([...journeys, optimistic]); return; }
    const idempotencyKey = window.crypto.randomUUID();
    apiRequest<StudentOpportunityRelationshipApi>(`students/me/opportunity-relationships/${opportunity.id}`, {
      method: "PUT",
      body: JSON.stringify({ modelId: "application", objective: "following", priority: "medium", sourceChannel: "website", idempotencyKey }),
    }).then((relationship) => setJourneys((current) => current.map((item) => item.opportunityId === opportunity.id ? fromRelationship(relationship) : item)))
      .then(() => recordBehavior("SAVE", opportunity.id, `behavior:${idempotencyKey}`))
      .catch(() => { setJourneys((current) => current.filter((item) => item.opportunityId !== opportunity.id)); setToast("Não foi possível salvar. Tente novamente."); });
  }, [journeys, session]);

  const removeJourney = useCallback((opportunityId: number) => {
    const previous = journeys.find((item) => item.opportunityId === opportunityId);
    setJourneys((current) => current.filter((item) => item.opportunityId !== opportunityId)); setToast("Oportunidade removida da sua Jornada.");
    if (!studentApiEnabled || !session) { persistAnonymous(journeys.filter((item) => item.opportunityId !== opportunityId)); return; }
    const idempotencyKey = window.crypto.randomUUID();
    const params = new URLSearchParams({ sourceChannel: "website", idempotencyKey });
    if (previous?.version != null) params.set("expectedVersion", String(previous.version));
    apiRequest(`students/me/opportunity-relationships/${opportunityId}?${params}`, { method: "DELETE" })
      .then(() => recordBehavior("UNSAVE", opportunityId, `behavior:${idempotencyKey}`))
      .catch(() => { if (previous) setJourneys((current) => [...current, previous]); setToast("Essa oportunidade mudou em outro dispositivo. Atualizamos sua Jornada."); void hydrate(); });
  }, [hydrate, journeys, session]);

  const markOfficialVisit = useCallback((opportunityId: number) => {
    if (!studentApiEnabled || !session) return;
    const current = journeys.find((item) => item.opportunityId === opportunityId);
    const idempotencyKey = window.crypto.randomUUID();
    void apiRequest(`students/me/opportunity-relationships/${opportunityId}/official-visit`, {
      method: "POST",
      body: JSON.stringify({ sourceChannel: "website", expectedVersion: current?.version, idempotencyKey }),
    }).then(() => recordBehavior("OPEN", opportunityId, `official:${idempotencyKey}`)).catch(() => undefined);
  }, [journeys, session]);

  const value = useMemo<SavedOpportunitiesContextValue>(() => ({ journeys, ready, getJourney: (id) => journeys.find((item) => item.opportunityId === id), isSaved: (id) => journeys.some((item) => item.opportunityId === id), saveOpportunity, startJourney: saveOpportunity, removeJourney, markOfficialVisit }), [journeys, markOfficialVisit, ready, removeJourney, saveOpportunity]);
  return <SavedOpportunitiesContext.Provider value={value}>{children}<AnimatePresence>{toast && <motion.div className="fixed bottom-5 left-1/2 z-[1400] inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#173b30] px-5 py-3 text-[9px] font-semibold text-white shadow-xl" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><BookmarkCheck size={15} />{toast}</motion.div>}</AnimatePresence></SavedOpportunitiesContext.Provider>;
}

export function useOpportunityJourney() {
  const context = useContext(SavedOpportunitiesContext);
  if (!context) throw new Error("useOpportunityJourney must be used inside OpportunityJourneyProvider.");
  return context;
}
