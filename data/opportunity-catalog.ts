import type { OpportunityType, Theme } from "@/types/taxonomy";

export type Opportunity = {
  id: number;
  slug?: string | null;
  officialUrl?: string;
  title: string;
  organization: string;
  description: string;
  category: string;
  area: string;
  deadline: string;
  deadlineGroup: "Hoje" | "Esta semana" | "Este mês" | "Depois";
  daysLeft: number;
  difficulty: string;
  competition: string;
  location: string;
  format: string;
  time: string;
  level: string;
  language: string;
  fee: string;
  added: number;
  popularity: number;
  accent: "green" | "purple" | "blue" | "orange";
};

export type OpportunityMetadata = {
  applicationStatus: "open" | "endingSoon" | "openingSoon" | "evergreen" | "closed" | "unknown";
  funding: "free" | "fullScholarship" | "partialScholarship" | "unknown";
  educationLevels: string[];
  themes: (Theme | string)[];
  opportunityTypes: (OpportunityType | string)[];
  location: "Brasil" | "Internacional";
  duration: "upToWeek" | "oneToFourWeeks" | "oneToThreeMonths" | "overThreeMonths" | "unknown";
  competition: "veryCompetitive" | "competitive" | "accessible" | "unknown";
  language: "Português" | "Inglês" | "Espanhol" | "Outros" | "unknown";
  editorialPick?: boolean;
  openingForecast?: string;
};

export const opportunities: Opportunity[] = [
  {
    id: 1,
    title: "Programa de Verão em Inteligência Artificial",
    organization: "Instituto de Computação Aplicada",
    description: "Quatro semanas criando projetos de IA com pesquisadores e estudantes de todo o Brasil.",
    category: "Inteligência Artificial",
    area: "Tecnologia",
    deadline: "21 jul",
    deadlineGroup: "Esta semana",
    daysLeft: 5,
    difficulty: "Intermediário",
    competition: "Alta",
    location: "São Paulo, SP",
    format: "Híbrido",
    time: "6h por semana",
    level: "Ensino médio",
    language: "Português",
    fee: "Gratuito",
    added: 3,
    popularity: 98,
    accent: "purple",
  },
  {
    id: 2,
    title: "Olimpíada Brasileira de Matemática — 2ª fase",
    organization: "OBMEP",
    description: "A maior olimpíada científica do país, com bolsas de iniciação científica para medalhistas.",
    category: "Olimpíadas",
    area: "Matemática",
    deadline: "16 jul",
    deadlineGroup: "Hoje",
    daysLeft: 0,
    difficulty: "Avançado",
    competition: "Alta",
    location: "Brasil",
    format: "Presencial",
    time: "3h de prova",
    level: "Fundamental e médio",
    language: "Português",
    fee: "Gratuito",
    added: 8,
    popularity: 100,
    accent: "orange",
  },
  {
    id: 3,
    title: "Iniciação Científica Júnior em Biotecnologia",
    organization: "Laboratório Horizonte",
    description: "Participe de uma equipe de pesquisa e desenvolva seu primeiro projeto científico com mentoria.",
    category: "Pesquisa",
    area: "Ciências",
    deadline: "31 jul",
    deadlineGroup: "Este mês",
    daysLeft: 15,
    difficulty: "Iniciante",
    competition: "Média",
    location: "Campinas, SP",
    format: "Presencial",
    time: "8h por semana",
    level: "Ensino médio",
    language: "Português",
    fee: "Gratuito",
    added: 1,
    popularity: 91,
    accent: "green",
  },
  {
    id: 4,
    title: "Bolsa Jovens Talentos em Tecnologia",
    organization: "Fundação Pró-Futuro",
    description: "Bolsa integral para formação em programação, produto e carreira durante seis meses.",
    category: "Bolsas",
    area: "Programação",
    deadline: "28 jul",
    deadlineGroup: "Este mês",
    daysLeft: 12,
    difficulty: "Iniciante",
    competition: "Média",
    location: "Brasil",
    format: "Online",
    time: "5h por semana",
    level: "Ensino médio",
    language: "Português",
    fee: "Gratuito",
    added: 5,
    popularity: 95,
    accent: "blue",
  },
  {
    id: 5,
    title: "Desafio Nacional de Soluções Climáticas",
    organization: "Impacta Jovem",
    description: "Transforme uma ideia de impacto ambiental em uma solução apresentada a especialistas.",
    category: "Competições",
    area: "Empreendedorismo",
    deadline: "19 jul",
    deadlineGroup: "Esta semana",
    daysLeft: 3,
    difficulty: "Intermediário",
    competition: "Média",
    location: "Brasil",
    format: "Online",
    time: "4 semanas",
    level: "Ensino médio e superior",
    language: "Português",
    fee: "Gratuito",
    added: 2,
    popularity: 87,
    accent: "green",
  },
  {
    id: 6,
    title: "Summer School de Ciência de Dados",
    organization: "Universidade Atlântica",
    description: "Uma experiência internacional para aprender ciência de dados e conhecer um novo ecossistema.",
    category: "Programas de verão",
    area: "Tecnologia",
    deadline: "10 ago",
    deadlineGroup: "Depois",
    daysLeft: 25,
    difficulty: "Intermediário",
    competition: "Alta",
    location: "Lisboa, Portugal",
    format: "Presencial",
    time: "3 semanas",
    level: "Ensino médio e superior",
    language: "Inglês",
    fee: "Bolsa disponível",
    added: 7,
    popularity: 93,
    accent: "purple",
  },
  {
    id: 7,
    title: "Maratona Brasileira de Programação Júnior",
    organization: "Sociedade Brasileira de Computação",
    description: "Resolva problemas em equipe e conheça estudantes que também amam construir com tecnologia.",
    category: "Competições",
    area: "Programação",
    deadline: "24 jul",
    deadlineGroup: "Este mês",
    daysLeft: 8,
    difficulty: "Intermediário",
    competition: "Alta",
    location: "Brasil",
    format: "Híbrido",
    time: "1 dia",
    level: "Ensino médio",
    language: "Português",
    fee: "Gratuito",
    added: 4,
    popularity: 96,
    accent: "blue",
  },
  {
    id: 8,
    title: "Programa Jovens Empreendedores",
    organization: "Instituto Geração",
    description: "Desenvolva uma ideia do zero com oficinas, mentores e uma comunidade de jovens criadores.",
    category: "Empreendedorismo",
    area: "Empreendedorismo",
    deadline: "18 ago",
    deadlineGroup: "Depois",
    daysLeft: 33,
    difficulty: "Iniciante",
    competition: "Baixa",
    location: "Brasil",
    format: "Online",
    time: "3h por semana",
    level: "Ensino médio",
    language: "Português",
    fee: "Gratuito",
    added: 0,
    popularity: 82,
    accent: "orange",
  },
  {
    id: 9,
    title: "Mentoria para Bolsas Internacionais",
    organization: "Pontes Educação",
    description: "Prepare sua candidatura com estudantes brasileiros que já conquistaram bolsas no exterior.",
    category: "Bolsas",
    area: "Intercâmbios",
    deadline: "30 ago",
    deadlineGroup: "Depois",
    daysLeft: 45,
    difficulty: "Intermediário",
    competition: "Média",
    location: "Global",
    format: "Online",
    time: "2h por semana",
    level: "Ensino médio e superior",
    language: "Português",
    fee: "Gratuito",
    added: 6,
    popularity: 89,
    accent: "purple",
  },
];

export const opportunityMetadata: Record<number, OpportunityMetadata> = {
  1: { applicationStatus: "endingSoon", funding: "free", educationLevels: ["Ensino Médio"], themes: ["Inteligência Artificial", "Ciências da Computação"], opportunityTypes: ["Programa de Verão"], location: "Brasil", duration: "oneToFourWeeks", competition: "veryCompetitive", language: "Português", editorialPick: true },
  2: { applicationStatus: "closed", funding: "free", educationLevels: ["Ensino Fundamental", "Ensino Médio"], themes: ["Matemática"], opportunityTypes: ["Olimpíada"], location: "Brasil", duration: "upToWeek", competition: "veryCompetitive", language: "Português" },
  3: { applicationStatus: "open", funding: "free", educationLevels: ["Ensino Médio"], themes: ["Biologia"], opportunityTypes: ["Pesquisa"], location: "Brasil", duration: "oneToThreeMonths", competition: "competitive", language: "Português" },
  4: { applicationStatus: "open", funding: "fullScholarship", educationLevels: ["Ensino Médio", "Técnico"], themes: ["Ciências da Computação", "Inteligência Artificial"], opportunityTypes: ["Bolsa"], location: "Brasil", duration: "overThreeMonths", competition: "competitive", language: "Português" },
  5: { applicationStatus: "endingSoon", funding: "free", educationLevels: ["Ensino Médio", "Graduação"], themes: ["Meio Ambiente", "Empreendedorismo"], opportunityTypes: ["Competição"], location: "Brasil", duration: "oneToFourWeeks", competition: "competitive", language: "Português" },
  6: { applicationStatus: "openingSoon", funding: "partialScholarship", educationLevels: ["Ensino Médio", "Graduação"], themes: ["Inteligência Artificial", "Ciências da Computação"], opportunityTypes: ["Programa de Verão"], location: "Internacional", duration: "oneToFourWeeks", competition: "veryCompetitive", language: "Inglês", openingForecast: "Inscrições previstas para agosto" },
  7: { applicationStatus: "open", funding: "free", educationLevels: ["Ensino Médio"], themes: ["Ciências da Computação"], opportunityTypes: ["Competição"], location: "Brasil", duration: "upToWeek", competition: "veryCompetitive", language: "Português" },
  8: { applicationStatus: "evergreen", funding: "free", educationLevels: ["Ensino Médio"], themes: ["Empreendedorismo"], opportunityTypes: ["Mentoria"], location: "Brasil", duration: "oneToThreeMonths", competition: "accessible", language: "Português" },
  9: { applicationStatus: "open", funding: "free", educationLevels: ["Ensino Médio", "Graduação"], themes: ["Economia"], opportunityTypes: ["Mentoria", "Bolsa"], location: "Internacional", duration: "oneToThreeMonths", competition: "competitive", language: "Português" },
};
