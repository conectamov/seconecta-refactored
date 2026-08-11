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
  id?: string | null;
  editionKey?: string | null;
  label?: string | null;
  applicationStatus: "open" | "closed" | "upcoming";
  applicationsOpenAt?: string | null;
  applicationsCloseAt?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  deadlineNote?: string | null;
  timeline: Record<string, unknown>[];
  source: "edition" | "legacyOpportunityFallback";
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
  organization: string;
  officialUrl?: string | null;
  coverImage?: string | null;
  type: string;
  location: string;
  educationLevels: string[];
  isFree: boolean;
  competitiveness: string[];
  summary: string;
  description: string;
  subjects: string[];
  goals: string[];
  tags: string[];
  edition: OpportunityEdition;
  requirements: OpportunityRequirement[];
  guide: OpportunityGuide;
  stats: {
    preparingStudentCount: number | null;
    privacyThreshold: number;
    thresholdMet: boolean;
  };
  humanVerified: boolean;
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
