import "server-only";

import type { OpportunityDetail } from "@/data/opportunity-details";
import type { OpportunityDetailApi } from "@/types/seconecta-api";
import type { OpportunityGuideDocument } from "@/types/opportunity-knowledge-hub";

const API_URL = process.env.SECONNECTA_API_URL?.replace(/\/$/, "");

const typeLabels: Record<string, string> = { OLYMPIAD: "Olimpíada", RESEARCH: "Pesquisa", SCHOLARSHIP: "Bolsa", SUMMER_PROGRAM: "Programa de Verão", COMPETITION: "Competição", EVENT: "Evento", HACKATHON: "Hackathon", VOLUNTEERING: "Voluntariado", MENTORSHIP: "Mentoria", MUN: "Simulação da ONU", EXTRACURRICULAR: "Programa extracurricular", INITIATIVE: "Iniciativa", WORKSHOP: "Workshop", POST: "Conteúdo" };
const educationLabels: Record<string, string> = { MIDDLE_SCHOOL: "Ensino Fundamental II", HIGH_SCHOOL: "Ensino Médio", FUNDAMENTAL_2: "Ensino Fundamental II", ENSINO_MEDIO_1: "1º ano do Ensino Médio", ENSINO_MEDIO_2: "2º ano do Ensino Médio", ENSINO_MEDIO_3: "3º ano do Ensino Médio", GAP_YEAR: "Gap year", UNDERGRAD: "Universidade", UNDERGRADUATE: "Universidade", OTHER: "Outros" };
const competitivenessLabels: Record<string, string> = { LOW: "Acessível", MEDIUM: "Competitiva", HIGH: "Muito competitiva", UNKNOWN: "Não informada" };

function formatDate(value: string | null) {
  if (!value) return "Prazo não informado";
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value));
}

function readString(record: Record<string, unknown>, ...keys: string[]) {
  for (const key of keys) if (typeof record[key] === "string") return record[key] as string;
  return "";
}

function mapTimeline(records: Array<Record<string, unknown>>, item: OpportunityDetailApi): OpportunityDetail["timeline"] {
  const mapped = records.map((record) => ({ date: readString(record, "date", "when"), label: readString(record, "label", "title", "name"), detail: readString(record, "detail", "description"), current: record.current === true })).filter((record) => record.label);
  if (mapped.length) return mapped;
  return [
    ...(item.applicationOpensAt ? [{ date: formatDate(item.applicationOpensAt), label: "Inscrições abrem", detail: "Data informada pela oportunidade" }] : []),
    ...(item.applicationClosesAt ? [{ date: formatDate(item.applicationClosesAt), label: "Inscrições encerram", detail: item.deadlineNote ?? "Confirme o horário na página oficial", current: item.applicationStatus === "open" }] : []),
    ...(item.programStartsAt ? [{ date: formatDate(item.programStartsAt), label: "Programa começa", detail: "Data prevista" }] : []),
    ...(item.programEndsAt ? [{ date: formatDate(item.programEndsAt), label: "Programa termina", detail: "Data prevista" }] : []),
  ];
}

export function mapOpportunityDetail(item: OpportunityDetailApi): OpportunityDetail {
  const closeDate = item.applicationClosesAt ?? item.applicationsCloseAt ?? item.deadline;
  return {
    id: item.id,
    slug: item.slug ?? String(item.id),
    title: item.title,
    organization: item.organization ?? "Organização não informada",
    officialUrl: item.officialUrl ?? "",
    organizationLogo: item.organizationLogo ?? undefined,
    coverImage: item.coverImage ?? undefined,
    type: typeLabels[item.type] ?? item.type,
    location: [item.location, item.deliveryFormat].filter(Boolean).join(" · ") || "Local não informado",
    educationLevel: item.educationLevels.map((level) => educationLabels[level] ?? level).join(" · ") || item.targetAudience || "Público não informado",
    deadline: formatDate(closeDate),
    deadlineNote: item.deadlineNote ?? (item.applicationStatus === "unknown" ? "Confirme o prazo na página oficial" : "Confirme o horário na página oficial"),
    competitiveness: item.competitiveness.map((level) => competitivenessLabels[level] ?? level).join(" · ") || "Não informada",
    applicationStatus: item.applicationStatus,
    summary: item.summary,
    description: item.description || item.summary,
    fitSummary: item.idealCandidateSummary ?? undefined,
    recommendationReasons: [],
    overview: item.overview.length ? item.overview.map((entry) => ({ label: entry.label, value: entry.value, detail: entry.detail ?? undefined })) : [
      { label: "Formato", value: item.deliveryFormat ?? "Não informado" },
      { label: "Custo", value: item.isFree ? "Gratuito" : item.costInformation ?? "Consulte a organização" },
      { label: "Carga horária", value: item.workload ?? "Não informada" },
    ],
    requirements: item.requirements.map((entry) => ({ label: entry.label, detail: entry.detail, required: entry.required })),
    timeline: mapTimeline(item.timeline, item),
    similar: [],
    humanVerified: item.humanVerified,
    lastVerifiedAt: item.lastVerifiedAt,
    canonicalSource: true,
  };
}

export function mapOpportunityGuide(item: OpportunityDetailApi, opportunity: OpportunityDetail): OpportunityGuideDocument {
  return {
    opportunityId: item.id,
    slug: opportunity.slug,
    title: item.guide.title,
    summary: item.guide.summary ?? "Informações e etapas para entender esta oportunidade.",
    updatedAt: new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date(item.guide.updatedAt)),
    readTime: `${item.guide.readTimeMinutes} min de leitura`,
    markdown: item.guide.markdown,
  };
}

export async function getCanonicalOpportunity(identifier: string) {
  if (!API_URL) throw new Error("SECONNECTA_API_URL is not configured");
  const response = await fetch(`${API_URL}/catalog/opportunities/${encodeURIComponent(identifier)}`, { next: { revalidate: 300 } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Catalog API returned ${response.status}`);
  return response.json() as Promise<OpportunityDetailApi>;
}
