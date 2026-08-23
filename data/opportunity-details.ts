import { opportunities, opportunityMetadata } from "@/data/opportunity-catalog";

export type OpportunityDetail = {
  id: number;
  slug: string;
  title: string;
  organization: string;
  officialUrl: string;
  organizationLogo?: string;
  coverImage?: string;
  type: string;
  location: string;
  educationLevel: string;
  deadline: string;
  deadlineNote: string;
  competitiveness: string;
  applicationStatus: "open" | "closed" | "upcoming" | "unknown";
  summary: string;
  description: string;
  fitSummary?: string;
  orientation?: {
    recommendation: "prioritize" | "consider" | "deprioritize";
    headline: string;
    paragraphs: string[];
    considerations: string[];
    now: { label: string; text: string }[];
    alternative?: { message: string; categories: string[] };
  };
  recommendationReasons: string[];
  overview: { label: string; value: string; detail?: string }[];
  requirements: { label: string; detail: string; required: boolean }[];
  timeline: { date: string; label: string; detail: string; current?: boolean }[];
  similar: { id: number; type: string; title: string; fit: string; deadline: string }[];
  humanVerified?: boolean;
  lastVerifiedAt?: string | null;
  canonicalSource?: boolean;
};

const primaryOpportunity: OpportunityDetail = {
  id: 1,
  slug: "programa-de-verao-em-inteligencia-artificial",
  title: "Programa de Verão em Inteligência Artificial",
  organization: "Instituto de Computação Aplicada",
  officialUrl: "https://institutodecomputacaoaplicada.org/programa-de-verao-em-inteligencia-artificial",
  coverImage: "/yygs-cover.jpg",
  type: "Programa de Verão",
  location: "São Paulo, SP · Híbrido",
  educationLevel: "Ensino Médio",
  deadline: "21 de julho",
  deadlineNote: "5 dias para se candidatar",
  competitiveness: "Alta",
  applicationStatus: "open",
  summary: "Quatro semanas desenvolvendo um projeto de IA com pesquisadores e estudantes de todo o Brasil — com bolsa integral para participantes selecionados.",
  description: "Durante quatro semanas, estudantes selecionados desenvolvem um projeto orientado de Inteligência Artificial em encontros híbridos com pesquisadores. O programa combina introdução técnica, acompanhamento e uma apresentação final, com apoio de transporte e alimentação para participantes bolsistas.",
  fitSummary: "Faz sentido se você quer transformar interesse em tecnologia em uma primeira experiência orientada de pesquisa.",
  orientation: {
    recommendation: "prioritize",
    headline: "Achamos que esta oportunidade merece sua atenção.",
    paragraphs: [
      "Ela combina bastante com seu interesse em Inteligência Artificial e pesquisa. Além disso, você já acompanha programas semelhantes, o que indica que ela faz sentido neste momento da sua jornada.",
      "Como as inscrições encerram em cinco dias, recomendamos priorizá-la ainda esta semana.",
    ],
    considerations: ["Pesquisa", "Inteligência Artificial", "Ensino Médio", "Programas intensivos", "Objetivo: experiência prática"],
    now: [
      { label: "Prazo", text: "Faltam 5 dias para o encerramento das inscrições." },
      { label: "Prioridade", text: "Ela merece atenção antes de outras oportunidades que você acompanha porque o prazo termina primeiro." },
      { label: "Preparação", text: "Reserve entre 8 e 12 horas nesta semana para concluir a candidatura com calma." },
    ],
  },
  recommendationReasons: ["Pesquisa", "Inteligência Artificial", "Ensino Médio", "Programas intensivos"],
  overview: [
    { label: "Duração", value: "4 semanas", detail: "6h por semana" },
    { label: "Local", value: "São Paulo", detail: "Encontros híbridos" },
    { label: "Idioma", value: "Português" },
    { label: "Formato", value: "Híbrido", detail: "Aulas e projeto" },
    { label: "Custo", value: "Gratuito" },
    { label: "Bolsa", value: "Integral", detail: "Transporte e alimentação" },
    { label: "Concorrência", value: "Alta", detail: "Seleção nacional" },
    { label: "Preparação", value: "8–12 horas", detail: "Estimativa seConecta" },
  ],
  requirements: [
    { label: "Formulário de candidatura", detail: "Informações acadêmicas e interesses", required: true },
    { label: "Texto de motivação", detail: "Até 500 palavras sobre uma pergunta que você quer investigar", required: true },
    { label: "Histórico escolar", detail: "PDF simples emitido pela escola", required: true },
    { label: "Carta de recomendação", detail: "De professor ou orientador que conheça seu trabalho", required: true },
    { label: "Projeto ou experiência anterior", detail: "Ajuda, mas não é obrigatório", required: false },
    { label: "Entrevista online", detail: "20 minutos para finalistas", required: true },
  ],
  timeline: [
    { date: "03 jun", label: "Inscrições abertas", detail: "Formulário disponível" },
    { date: "21 jul", label: "Inscrições encerram", detail: "Até 23h59", current: true },
    { date: "05 ago", label: "Entrevistas", detail: "Finalistas recebem convite" },
    { date: "12 ago", label: "Resultados", detail: "Divulgação por e-mail" },
    { date: "02 set", label: "Programa começa", detail: "Encontro de abertura" },
  ],
  similar: [
    { id: 3, type: "Pesquisa", title: "Iniciação Científica Júnior em Biotecnologia", fit: "Para começar com mentoria", deadline: "Até 31 jul" },
    { id: 4, type: "Bolsa", title: "Bolsa Jovens Talentos em Tecnologia", fit: "Formação mais longa e gratuita", deadline: "Até 28 jul" },
    { id: 7, type: "Competição", title: "Maratona Brasileira de Programação Júnior", fit: "Para colocar conhecimento em prática", deadline: "Até 24 jul" },
  ],
};

const officialUrls: Record<number, string> = {
  1: primaryOpportunity.officialUrl,
  2: "https://www.obmep.org.br/",
  3: "https://laboratoriohorizonte.org.br/iniciacao-cientifica",
  4: "https://fundacaoprofuturo.org.br/jovens-talentos",
  5: "https://impactajovem.org.br/desafio-climatico",
  6: "https://universidadeatlantica.edu/summer-school-data",
  7: "https://www.sbc.org.br/",
  8: "https://institutogeracao.org.br/jovens-empreendedores",
  9: "https://ponteseducacao.org.br/mentoria-bolsas",
};

const catalogSummaries = Object.fromEntries(opportunities.map((item) => [item.id, {
  title: item.title,
  organization: item.organization,
  type: opportunityMetadata[item.id].opportunityTypes[0],
  officialUrl: officialUrls[item.id],
}])) as Record<number, Pick<OpportunityDetail, "title" | "organization" | "type" | "officialUrl">>;

export function getOpportunityDetail(id: number): OpportunityDetail | null {
  const catalogItem = catalogSummaries[id];
  if (!catalogItem) return null;
  if (id === 1) return primaryOpportunity;

  const detail: OpportunityDetail = {
    ...primaryOpportunity,
    ...catalogItem,
    coverImage: undefined,
    id,
    slug: (() => {
      const acronym = catalogItem.organization.trim();
      const uniqueAcronym = /^[A-Z0-9]{2,10}$/.test(acronym)
        && Object.values(catalogSummaries).filter((item) => item.organization === acronym).length === 1;
      return (uniqueAcronym ? acronym : catalogItem.title).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    })(),
    summary: `${catalogItem.title} é uma experiência selecionada pela seConecta para estudantes que querem avançar com orientação e clareza sobre os próximos passos.`,
    description: `${catalogItem.title} oferece uma experiência estruturada para estudantes do Ensino Médio conhecerem a área, desenvolverem habilidades práticas e entenderem os próximos passos possíveis. Consulte a organização responsável para confirmar formato, conteúdo e regras desta edição.`,
    fitSummary: `Faz sentido para estudantes que desejam explorar ${catalogItem.type.toLowerCase()} e transformar interesse em experiência concreta.`,
    recommendationReasons: [catalogItem.type, "Ensino Médio", "Gratuito", "Combina com seus interesses"],
    similar: primaryOpportunity.similar.filter((item) => item.id !== id),
  };

  if (id === 2) {
    return {
      ...detail,
      deadline: "Inscrições encerradas",
      deadlineNote: "Acompanhe a próxima edição",
      applicationStatus: "closed",
      orientation: {
        recommendation: "deprioritize",
        headline: "Talvez esta não seja a melhor prioridade para você neste momento.",
        paragraphs: [
          "As inscrições desta edição já encerraram e você ainda está construindo a preparação necessária para a segunda fase.",
          "Pelo que sabemos até agora, outras oportunidades abertas parecem oferecer um retorno maior para os objetivos que você definiu.",
        ],
        considerations: ["Matemática", "Ensino Médio", "Inscrições encerradas", "Preparação olímpica"],
        now: [
          { label: "Situação", text: "A edição atual não aceita novas inscrições." },
          { label: "Prioridade", text: "Concentre seu tempo em uma oportunidade aberta com prazo próximo." },
          { label: "Preparação", text: "Use este ciclo para fortalecer sua base e acompanhar a próxima edição." },
        ],
        alternative: {
          message: "Se o seu objetivo é avançar em matemática, estas trilhas podem fazer mais sentido agora:",
          categories: ["Olimpíadas com inscrições abertas", "Mentorias de matemática", "Programas de preparação"],
        },
      },
    };
  }

  return detail;
}

export const opportunityIds = Object.keys(catalogSummaries).map(Number);
export const opportunitySlugs = opportunityIds.map((id) => getOpportunityDetail(id)!).map((opportunity) => opportunity.slug);

export function getOpportunityDetailBySlug(slug: string): OpportunityDetail | null {
  return opportunityIds.map((id) => getOpportunityDetail(id)).find((opportunity) => opportunity?.slug === slug) ?? null;
}
