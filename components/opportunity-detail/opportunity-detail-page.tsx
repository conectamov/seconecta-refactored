"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock3,
  ExternalLink,
  FileText,
  Gauge,
  Globe2,
  GraduationCap,
  Languages,
  LibraryBig,
  ListChecks,
  MapPin,
  Monitor,
  Route,
  Rows3,
  Share2,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useOpportunityJourney } from "@/components/opportunity-journey-provider";
import { OpportunityGuide } from "@/components/opportunity-detail/opportunity-guide";
import { OpportunityMaterialsPanel } from "@/components/opportunity-detail/opportunity-materials-panel";
import { OpportunityTimeline } from "@/components/opportunity-detail/opportunity-timeline";
import { OpportunityShareModal } from "@/components/opportunity-share-modal";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppHelpLink } from "@/components/whatsapp-help-link";
import { getOpportunityDetail, type OpportunityDetail } from "@/data/opportunity-details";
import { getOpportunityCanonicalPath } from "@/services/opportunity-seo-service";
import type { OpportunityGuideDocument } from "@/types/opportunity-knowledge-hub";

function opportunityHref(opportunityId: number) {
  const opportunity = getOpportunityDetail(opportunityId);
  return opportunity ? getOpportunityCanonicalPath(opportunity) : `/explorar/${opportunityId}`;
}

function OpportunityActions({ opportunity, inverse = false }: { opportunity: OpportunityDetail; inverse?: boolean }) {
  const { isSaved, saveOpportunity, removeJourney, markOfficialVisit } = useOpportunityJourney();
  const saved = isSaved(opportunity.id);
  const opportunityRef = { id: opportunity.id, title: opportunity.title, officialUrl: opportunity.officialUrl };
  const primaryClass = inverse
    ? "inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#056e57] shadow-[0_8px_24px_rgba(0,0,0,.08)] transition hover:-translate-y-0.5 hover:bg-[#f1faf6]"
    : saved
      ? "inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#bcded0] bg-[#eaf8f2] px-6 text-sm font-semibold text-[#056e57] transition hover:-translate-y-0.5"
      : "inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#079272] px-6 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(7,146,114,.18)] transition hover:-translate-y-0.5 hover:bg-[#067a60]";
  const officialClass = inverse
    ? "inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 text-sm font-semibold text-white no-underline transition hover:-translate-y-0.5 hover:bg-white/14"
    : "inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#dfe5e1] bg-white px-6 text-sm font-semibold text-[#1c372c] no-underline transition hover:-translate-y-0.5 hover:border-[#079272]/30 hover:bg-[#f4faf7]";

  return <div className="flex flex-wrap gap-3">
    <button type="button" className={primaryClass} onClick={() => saved ? removeJourney(opportunity.id) : saveOpportunity(opportunityRef)}>
      {saved ? <><Check size={17} /> Salva na Jornada</> : <>Salvar oportunidade <ArrowRight size={17} /></>}
    </button>
    {opportunity.officialUrl && <a href={opportunity.officialUrl} onClick={() => markOfficialVisit(opportunity.id)} target="_blank" rel="noopener noreferrer" className={officialClass}>Site oficial <ExternalLink size={16} /></a>}
  </div>;
}

function SidebarActions({ opportunity }: { opportunity: OpportunityDetail }) {
  const { isSaved, saveOpportunity, removeJourney, markOfficialVisit } = useOpportunityJourney();
  const saved = isSaved(opportunity.id);
  return <div className="grid gap-3">
    <button type="button" onClick={() => saved ? removeJourney(opportunity.id) : saveOpportunity({ id: opportunity.id, title: opportunity.title, officialUrl: opportunity.officialUrl })} className={saved ? "flex h-11 w-full items-center justify-center gap-2 rounded-[15px] border border-[#bcded0] bg-[#eaf8f2] px-4 text-sm font-semibold text-[#056e57] transition hover:bg-[#e1f4eb]" : "flex h-11 w-full items-center justify-center gap-2 rounded-[15px] bg-[#079272] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(7,146,114,.17)] transition hover:bg-[#067a60]"}>
      {saved ? <><Check size={15} /> Salva na Jornada</> : <>Salvar oportunidade <ArrowRight size={15} /></>}
    </button>
    {opportunity.officialUrl && <a href={opportunity.officialUrl} onClick={() => markOfficialVisit(opportunity.id)} target="_blank" rel="noopener noreferrer" className="flex h-11 w-full items-center justify-center gap-2 rounded-[15px] border border-[#dfe5e1] bg-white/75 px-4 text-sm font-semibold text-[#355247] no-underline transition hover:border-[#079272]/30 hover:bg-[#f4faf7]">Site oficial <ExternalLink size={15} /></a>}
  </div>;
}

function OpportunityFactRail({ opportunity }: { opportunity: OpportunityDetail }) {
  const lookup = (label: string) => opportunity.overview.find((item) => item.label === label)?.value ?? "—";
  const isInternational = /internacional|portugal|global|exterior/i.test(opportunity.location);
  const facts = [
    { label: "Prazo", value: opportunity.deadline, icon: CalendarDays, tone: "text-[#b35a42]" },
    { label: "Alcance", value: isInternational ? "Internacional" : "Nacional", icon: Globe2, tone: "text-[#4e78aa]" },
    { label: "Custo", value: lookup("Bolsa") !== "—" ? lookup("Bolsa") : lookup("Custo"), icon: CircleDollarSign, tone: "text-[#079272]" },
    { label: "Nível", value: opportunity.educationLevel, icon: GraduationCap, tone: "text-[#7967d8]" },
    { label: "Preparação", value: lookup("Preparação") !== "—" ? lookup("Preparação") : "Consulte o guia", icon: Clock3, tone: "text-[#b87824]" },
    { label: "Concorrência", value: opportunity.competitiveness, icon: Gauge, tone: "text-[#079272]" },
  ];
  return <div className="mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">{facts.map(({ label, value, icon: Icon, tone }) => <div className="group rounded-[17px] border border-white/90 bg-white/80 px-4 py-4 shadow-[0_10px_26px_rgba(28,54,43,.045)] transition hover:-translate-y-0.5" key={label}><span className="grid size-9 place-items-center rounded-xl bg-[#f2f6f3]"><Icon size={19} className={tone} /></span><span className="mt-3 block text-[9px] font-bold uppercase tracking-[.1em] text-[#7d8882]">{label}</span><strong className="mt-1 block text-xs leading-4 text-[#1c372c]">{value}</strong></div>)}</div>;
}

export function OpportunityHero({ opportunity, onShare }: { opportunity: OpportunityDetail; onShare: () => void }) {
  return <section className="relative border-b border-[#dfe5e1] bg-[radial-gradient(circle_at_80%_10%,rgba(2,109,240,.10),transparent_32%),radial-gradient(circle_at_15%_80%,rgba(11,196,182,.12),transparent_32%),#f8faf7]">
    <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] gap-9 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_310px] lg:items-end">
      <div>
        <Link href="/explorar" className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-[#52615a] no-underline hover:text-[#079272]"><ArrowLeft size={15} /> Voltar para oportunidades</Link>
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold"><span className="rounded-full bg-[#e9e8fb] px-3 py-1.5 text-[#6555b5]">{opportunity.type}</span><span className="inline-flex items-center gap-2 rounded-full border border-[#dfe5e1] bg-white/70 px-3 py-1.5 text-[#52615a]">{opportunity.organizationLogo && <Image className="size-4 rounded object-contain" src={opportunity.organizationLogo} alt="" width={16} height={16} />}{opportunity.organization}</span></div>
        <h1 className="max-w-4xl text-[clamp(2.35rem,5vw,4rem)] font-semibold leading-[1.01] tracking-[-0.06em] text-[#18372b]">{opportunity.title}</h1>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-[#52615a] md:text-base">{opportunity.summary}</p>
        <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#52615a]"><MapPin size={16} className="text-[#079272]" />{opportunity.location}</div>
        <OpportunityFactRail opportunity={opportunity} />
      </div>
      <aside className={`rounded-[24px] border border-white/80 bg-white/90 shadow-[0_20px_55px_rgba(27,63,49,.10)] backdrop-blur ${opportunity.coverImage ? "p-2" : "p-5"}`} aria-label="Imagem, prazo e ações da oportunidade">
        {opportunity.coverImage && <figure className="relative aspect-[16/10] overflow-hidden rounded-[19px] bg-[#e8eeeb]"><Image src={opportunity.coverImage} alt={`Imagem de ${opportunity.title}`} fill priority sizes="(min-width: 1024px) 294px, calc(100vw - 64px)" className="object-cover" /></figure>}
        <div className={opportunity.coverImage ? "px-3 pb-3 pt-5" : ""}><span className="text-[10px] font-bold uppercase tracking-[.14em] text-[#b35a42]">Prazo principal</span><strong className="mt-2 block text-2xl tracking-[-.04em] text-[#1c372c]">{opportunity.deadline}</strong><p className="mt-1 text-[10px] text-[#b35a42]">{opportunity.deadlineNote}</p><div className="mt-5"><OpportunityActions opportunity={opportunity} /></div><button type="button" onClick={onShare} className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full text-[11px] font-semibold text-[#52615a] transition hover:bg-[#edf5f1] hover:text-[#056e57]"><Share2 size={15} /> Compartilhar</button></div>
      </aside>
    </div>
  </section>;
}

type DetailSectionId = "overview" | "requirements" | "guide" | "materials";
const detailSections = [
  { id: "overview" as const, label: "Visão geral", description: "Contexto e cronograma", icon: Rows3 },
  { id: "requirements" as const, label: "Requisitos", description: "O que você precisa", icon: ListChecks },
  { id: "guide" as const, label: "Guia", description: "Orientação prática", icon: Route },
  { id: "materials" as const, label: "Materiais", description: "Links selecionados", icon: LibraryBig },
];

function PanelHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <header className="mb-7 border-b border-[#e5e9e6] pb-6"><span className="text-[10px] font-bold uppercase tracking-[.14em] text-[#079272]">{eyebrow}</span><h2 className="mt-2 text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-.045em] text-[#1c372c]">{title}</h2><p className="mt-2 max-w-2xl text-xs leading-6 text-[#69756f]">{description}</p></header>;
}

const overviewIcons = [Clock3, MapPin, Languages, Monitor, CircleDollarSign, GraduationCap, Gauge, CalendarDays];

function OverviewPanel({ opportunity }: { opportunity: OpportunityDetail }) {
  const currentStep = Math.max(opportunity.timeline.findIndex((item) => item.current), 0);
  return <div>
    <PanelHeading eyebrow="Em um olhar" title="Entenda antes de decidir." description="O essencial para avaliar se esta oportunidade combina com seu momento." />
    <OpportunityTimeline steps={opportunity.timeline.map((item) => ({ title: item.label, date: item.date, description: item.detail }))} currentStepIndex={currentStep} />
    <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{opportunity.overview.map((item, index) => { const Icon = overviewIcons[index] ?? Check; return <div className={index % 3 === 0 ? "min-h-36 rounded-[18px] border border-[#dfe5e1] bg-[#f2f7f4] p-4 md:p-5" : "min-h-36 rounded-[18px] border border-[#dfe5e1] bg-white p-4 shadow-[0_8px_20px_rgba(28,54,43,.025)] md:p-5"} key={item.label}><Icon size={17} className="mb-6 text-[#079272]" /><dt className="text-[9px] font-bold uppercase tracking-[.1em] text-[#89938e]">{item.label}</dt><dd className="mt-1.5 text-base font-semibold tracking-[-.025em] text-[#1c372c]">{item.value}</dd>{item.detail && <small className="mt-1 block text-[9px] leading-4 text-[#69756f]">{item.detail}</small>}</div>; })}</dl>
    {opportunity.orientation && <article className="relative mt-5 overflow-hidden rounded-[22px] border border-[#bfe2d3] bg-[linear-gradient(135deg,#eaf8f2_0%,#f7fbf9_72%)] p-6 shadow-[0_14px_34px_rgba(7,146,114,.08)] md:p-7"><Sparkles className="absolute right-6 top-6 text-[#079272]/20" size={28} /><span className="text-[9px] font-bold uppercase tracking-[.14em] text-[#057259]">Nossa leitura</span><h3 className="mt-3 max-w-2xl text-xl font-semibold leading-tight tracking-[-.035em] text-[#18372b]">{opportunity.orientation.headline}</h3><div className="mt-4 grid max-w-2xl gap-3">{opportunity.orientation.paragraphs.slice(0, 3).map((paragraph) => <p className="text-xs leading-6 text-[#496258]" key={paragraph}>{paragraph}</p>)}</div></article>}
    <section className="mt-8 border-t border-[#e3e8e5] pt-7"><span className="text-[9px] font-bold uppercase tracking-[.12em] text-[#87928c]">Sobre a oportunidade</span><p className="mt-3 max-w-3xl text-xs leading-7 text-[#52615a]">{opportunity.description}</p></section>
  </div>;
}

function RequirementsPanel({ opportunity }: { opportunity: OpportunityDetail }) {
  return <div><PanelHeading eyebrow="Preparação" title="Prepare sua candidatura." description="Transforme os requisitos em uma sequência concreta de preparação." /><div className="mb-8 grid gap-3 sm:grid-cols-2"><div className="rounded-[18px] border border-[#dbe7e0] bg-[#eef7f2] p-4"><Clock3 size={17} className="text-[#079272]" /><span className="mt-4 block text-[9px] font-bold uppercase tracking-[.1em] text-[#6f8077]">Preparação</span><strong className="mt-1 block text-base text-[#1c372c]">{opportunity.canonicalSource ? "Comece pelos itens obrigatórios" : "8–12 horas"}</strong></div><div className="rounded-[18px] border border-[#e4e5e7] bg-[#f8f8fa] p-4"><FileText size={17} className="text-[#7967d8]" /><span className="mt-4 block text-[9px] font-bold uppercase tracking-[.1em] text-[#777a85]">Itens para reunir</span><strong className="mt-1 block text-base text-[#1c372c]">{opportunity.requirements.filter((item) => item.required).length} obrigatórios</strong></div></div>{opportunity.requirements.length ? <div className="divide-y divide-[#e2e7e4] rounded-[20px] border border-[#dfe5e1] bg-white px-5">{opportunity.requirements.map((item) => <div className="flex gap-3 py-4" key={item.label}><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#eaf8f2] text-[#079272]"><Check size={13} /></span><div><div className="flex flex-wrap items-center gap-2"><strong className="text-xs text-[#1c372c]">{item.label}</strong>{!item.required && <span className="text-[8px] font-bold uppercase tracking-wide text-[#839089]">Diferencial</span>}</div><p className="mt-1 text-[10px] leading-5 text-[#69756f]">{item.detail}</p></div></div>)}</div> : <p className="rounded-[18px] border border-[#dfe5e1] bg-white p-5 text-xs text-[#69756f]">Os requisitos ainda não foram detalhados no catálogo. Confirme-os na fonte oficial antes de se inscrever.</p>}</div>;
}

export function OpportunityWorkspace({ opportunity, guideDocument }: { opportunity: OpportunityDetail; guideDocument: OpportunityGuideDocument }) {
  const [activeSection, setActiveSection] = useState<DetailSectionId>("overview");
  const selectSection = useCallback((section: DetailSectionId) => { setActiveSection(section); window.requestAnimationFrame(() => document.getElementById("opportunity-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" })); }, []);
  useEffect(() => {
    const aliases: Record<string, DetailSectionId> = { "visao-geral": "overview", requisitos: "requirements", guide: "guide", guia: "guide", materiais: "materials", materials: "materials", resources: "materials" };
    const requested = new URLSearchParams(window.location.search).get("secao");
    if (requested && aliases[requested]) setActiveSection(aliases[requested]);
  }, []);
  const panels: Record<DetailSectionId, React.ReactNode> = { overview: <OverviewPanel opportunity={opportunity} />, requirements: <RequirementsPanel opportunity={opportunity} />, guide: <OpportunityGuide document={guideDocument} />, materials: <OpportunityMaterialsPanel opportunity={opportunity} /> };
  const visibleSections = opportunity.canonicalSource ? detailSections.filter((section) => section.id !== "materials") : detailSections;
  return <section id="opportunity-workspace" className="mx-auto grid w-[min(1160px,calc(100%-48px))] scroll-mt-24 gap-7 py-8 md:grid-cols-[296px_minmax(0,1fr)] md:items-start md:py-10">
    <aside className="sticky top-[72px] z-30 -mx-6 overflow-x-auto border-y border-[#dfe5e1] bg-[#fafbf9]/95 px-6 py-3 backdrop-blur-xl md:top-[96px] md:mx-0 md:overflow-visible md:rounded-[24px] md:border md:bg-white md:p-4" aria-label="Seções da oportunidade"><span className="mb-3 hidden px-3 pt-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#7d8882] md:block">Nesta oportunidade</span><nav className="flex min-w-max gap-2 md:grid md:min-w-0 md:gap-2">{visibleSections.map(({ id, label, description, icon: Icon }) => <button className={activeSection === id ? "flex items-center gap-4 rounded-[18px] bg-[#eaf8f2] px-4 py-4 text-left text-[#056e57] md:w-full" : "flex items-center gap-4 rounded-[18px] px-4 py-4 text-left text-[#69756f] transition hover:bg-[#f3f5f2] hover:text-[#1c372c] md:w-full"} type="button" onClick={() => selectSection(id)} aria-current={activeSection === id ? "page" : undefined} key={id}><span className={activeSection === id ? "grid size-10 shrink-0 place-items-center rounded-[13px] bg-white text-[#079272] shadow-[0_5px_14px_rgba(7,146,114,.09)]" : "grid size-10 shrink-0 place-items-center rounded-[13px] bg-[#f1f5f2] text-[#52615a]"}><Icon size={21} /></span><span><strong className="block text-[13px] font-semibold">{label}</strong><small className="mt-1 hidden text-[10px] leading-4 opacity-75 md:block">{description}</small></span></button>)}</nav><div className="mt-4 hidden border-t border-[#e5e9e6] px-4 pb-3 pt-5 md:block"><span className="text-[10px] font-bold uppercase tracking-[.1em] text-[#b35a42]">Prazo</span><strong className="mt-1.5 block text-base text-[#1c372c]">{opportunity.deadline}</strong><p className="mt-1 text-[10px] text-[#b35a42]">{opportunity.deadlineNote}</p><div className="mt-5"><SidebarActions opportunity={opportunity} /></div></div></aside>
    <div className="min-h-[680px] px-1 py-4 md:px-8 md:py-5"><AnimatePresence mode="wait" initial={false}><motion.div key={activeSection} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: .18 }}>{panels[activeSection]}</motion.div></AnimatePresence></div>
  </section>;
}

export function RelatedOpportunitiesSection({ opportunity }: { opportunity: OpportunityDetail }) {
  if (!opportunity.similar.length) return null;
  return <section className="border-t border-[#dfe5e1] bg-[#f4f7f5] py-16 md:py-20"><div className="mx-auto w-[min(1160px,calc(100%-48px))]"><div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><span className="text-[10px] font-bold uppercase tracking-[.14em] text-[#079272]">Continue explorando</span><h2 className="mt-2 text-[clamp(1.7rem,3vw,2.35rem)] font-semibold tracking-[-.045em] text-[#1c372c]">Oportunidades relacionadas</h2><p className="mt-2 text-xs leading-6 text-[#69756f]">Caminhos que compartilham temas, momento ou formato com esta oportunidade.</p></div><Link href="/explorar" className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#056e57] no-underline">Explorar todas <ArrowRight size={15} /></Link></div><div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none]">{opportunity.similar.map((item) => <Link href={opportunityHref(item.id)} className="group flex min-h-52 w-[min(290px,78vw)] shrink-0 snap-start flex-col rounded-[21px] border border-[#dfe5e1] bg-white p-5 no-underline shadow-[0_10px_28px_rgba(28,54,43,.045)] transition hover:-translate-y-1" key={item.id}><span className="text-[9px] font-bold uppercase tracking-[.1em] text-[#7967d8]">{item.type}</span><h3 className="mt-4 text-base font-semibold leading-6 tracking-[-.03em] text-[#1c372c]">{item.title}</h3><p className="mt-3 text-[10px] leading-5 text-[#69756f]">{item.fit}</p><div className="mt-auto flex items-center justify-between border-t border-[#e7ebe8] pt-4 text-[10px] font-semibold text-[#52615a]"><span>{item.deadline}</span><ArrowRight size={15} /></div></Link>)}</div></div></section>;
}

function OpportunityBreadcrumbs({ opportunity }: { opportunity: OpportunityDetail }) {
  return <nav className="border-b border-[#e5e9e6] bg-white" aria-label="Breadcrumb"><ol className="mx-auto flex w-[min(1160px,calc(100%-48px))] items-center gap-2 overflow-hidden py-3 text-[9px] text-[#7b8781]"><li><Link href="/" className="no-underline">Início</Link></li><li>/</li><li><Link href="/explorar" className="no-underline">Oportunidades</Link></li><li>/</li><li className="truncate font-semibold text-[#456156]"><Link href={getOpportunityCanonicalPath(opportunity)} className="no-underline">{opportunity.title}</Link></li></ol></nav>;
}

export function MobileActionBar({ opportunity }: { opportunity: OpportunityDetail }) {
  return <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#dfe5e1] bg-white/94 px-4 py-3 shadow-[0_-12px_35px_rgba(28,54,43,.09)] backdrop-blur-xl md:hidden"><OpportunityActions opportunity={opportunity} /></div>;
}

export function OpportunityDetailPage({ opportunity, guideDocument }: { opportunity: OpportunityDetail; guideDocument: OpportunityGuideDocument }) {
  const [shareOpen, setShareOpen] = useState(false);
  return <main className="min-h-screen bg-[#fafbf9] pb-20 font-[family-name:var(--font-poppins)] text-[#1c372c] md:pb-0">
    <SiteHeader />
    <OpportunityBreadcrumbs opportunity={opportunity} />
    <OpportunityHero opportunity={opportunity} onShare={() => setShareOpen(true)} />
    <OpportunityWorkspace opportunity={opportunity} guideDocument={guideDocument} />
    <RelatedOpportunitiesSection opportunity={opportunity} />
    <footer className="py-10 text-center text-[10px] text-[#7d8781]">{opportunity.humanVerified ? `Informações verificadas pela seConecta${opportunity.lastVerifiedAt ? ` · última verificação em ${new Intl.DateTimeFormat("pt-BR").format(new Date(opportunity.lastVerifiedAt))}` : ""}.` : "Informações organizadas pela seConecta. Confirme os detalhes na fonte oficial antes de se inscrever."}</footer>
    <MobileActionBar opportunity={opportunity} />
    <WhatsAppHelpLink floating className="bottom-20 md:bottom-5" />
    <OpportunityShareModal opportunity={shareOpen ? opportunity : null} onClose={() => setShareOpen(false)} />
  </main>;
}
