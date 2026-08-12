export type JourneyModelId = "application" | "competition" | "event";
export type OpportunityObjective = "following" | "applying" | "participating";
export type ApplicationResult = "pending" | "approved" | "rejected";
export type OpportunityPriority = "high" | "medium" | "low";
export type JourneyStage =
  | "watching"
  | "interested"
  | "visitedOfficialPage"
  | "preparing"
  | "applied"
  | "waitingForResult"
  | "accepted"
  | "participating"
  | "rejected"
  | "completed"
  | "archived";

export type OpportunityWorkflowStage = {
  id: string;
  label: string;
  position?: number;
  total?: number;
};

export type StudentOpportunityRelationship = {
  opportunityId: number;
  studentId: string;
  modelId: JourneyModelId;
  objective: OpportunityObjective;
  saved: boolean;
  priority: OpportunityPriority;
  applicationResult: ApplicationResult;
  stage: JourneyStage;
  completed: boolean;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
  officialPageVisitedAt?: string | null;
  acceptedAt?: string | null;
  applicationProgress: {
    completedItemIds: string[];
    updatedAt: string;
  };
  workflowStage?: OpportunityWorkflowStage | null;
  version: number;
};

export type OpportunityRequirement = {
  id: string;
  label: string;
  detail: string;
  required: boolean;
  position: number;
};

export type OpportunityEdition = {
  applicationStatus: "open" | "closed" | "upcoming";
  applicationsOpenAt?: string | null;
  applicationsCloseAt?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  deadlineNote?: string | null;
  timeline: Record<string, unknown>[];
  source: "canonicalOpportunity" | "legacyOpportunityFallback";
};

export type OpportunityGuide = {
  id?: string | null;
  opportunityId: number;
  title: string;
  summary?: string | null;
  markdown: string;
  version?: number | null;
  updatedAt: string;
  readTimeMinutes: number;
  curated: boolean;
};

export type OpportunityDetailApi = {
  id: number;
  slug?: string | null;
  title: string;
  organization?: string | null;
  organizationLogo?: string | null;
  officialUrl?: string | null;
  coverImage?: string | null;
  type: string;
  location: string;
  educationLevels: string[];
  targetAudience?: string | null;
  deliveryFormat?: string | null;
  costInformation?: string | null;
  workload?: string | null;
  isFree: boolean;
  competitiveness: string[];
  applicationStatus: "open" | "closed" | "upcoming";
  applicationOpensAt?: string | null;
  applicationClosesAt?: string | null;
  programStartsAt?: string | null;
  programEndsAt?: string | null;
  deadline?: string | null;
  deadlineNote?: string | null;
  summary: string;
  description: string;
  idealCandidateSummary?: string | null;
  subjects: string[];
  goals: string[];
  experienceLevels: string[];
  preparationHorizons: string[];
  recurrenceTypes: string[];
  tags: string[];
  overview: { label: string; value: string; detail?: string | null }[];
  edition: OpportunityEdition;
  requirements: OpportunityRequirement[];
  applicationProcess: (Record<string, unknown> | string)[];
  benefits: (Record<string, unknown> | string)[];
  trajectory: Record<string, unknown>[];
  guidance: Record<string, unknown>;
  timeline: Record<string, unknown>[];
  popularQuestions: Record<string, unknown>[];
  suggestedQuestions: Record<string, string[]>;
  references: (Record<string, unknown> | string)[];
  guide: OpportunityGuide;
  stats: {
    preparingStudentCount: number | null;
    privacyThreshold: number;
    thresholdMet: boolean;
  };
  humanVerified: boolean;
  lastVerifiedAt?: string | null;
  updatedAt: string;
};

export type RecommendationFeedback = {
  id: string;
  opportunityId: number;
  feedbackScore: -1 | 0 | 1;
  recommendationId?: string | null;
  surface?: string | null;
  sourceChannel: string;
  createdAt: string;
};

export type AnonymousOpportunityRelationship = {
  opportunityId: number;
  modelId?: JourneyModelId;
  objective: OpportunityObjective;
  priority: OpportunityPriority;
  applicationResult?: ApplicationResult;
  completed?: boolean;
  officialPageVisitedAt?: string;
  completedItemIds?: string[];
  workflowStage?: OpportunityWorkflowStage | null;
};
