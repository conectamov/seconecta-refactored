import { SeConectaApiClient } from "@/services/seconecta-api-client";
import type {
  AnonymousOpportunityRelationship,
  ApplicationResult,
  JourneyModelId,
  OpportunityDetailApi,
  OpportunityObjective,
  OpportunityPriority,
  OpportunityWorkflowStage,
  RecommendationFeedback,
  StudentOpportunityRelationship,
} from "@/types/seconecta-api";

type MutationMetadata = {
  expectedVersion?: number;
  idempotencyKey?: string;
  sourceChannel?: "website" | "whatsapp" | "coach";
};

export class OpportunityApiService {
  constructor(private readonly client: SeConectaApiClient) {}

  getDetail(identifier: number | string) {
    return this.client.request<OpportunityDetailApi>(
      `/catalog/opportunities/${encodeURIComponent(String(identifier))}`,
    );
  }

  async listRelationships(includeArchived = false) {
    const result = await this.client.request<{
      data: StudentOpportunityRelationship[];
      count: number;
    }>(
      `/students/me/opportunity-relationships?includeArchived=${includeArchived}`,
    );
    return result.data;
  }

  async importAnonymousRelationships(
    importId: string,
    relationships: AnonymousOpportunityRelationship[],
  ) {
    const result = await this.client.request<{
      data: StudentOpportunityRelationship[];
      count: number;
    }>("/students/me/opportunity-relationships/import", {
      method: "POST",
      body: JSON.stringify({ importId, relationships }),
    });
    return result.data;
  }

  getRelationship(opportunityId: number) {
    return this.client.request<StudentOpportunityRelationship>(
      `/students/me/opportunity-relationships/${opportunityId}`,
    );
  }

  save(
    opportunityId: number,
    input: MutationMetadata & {
      objective: OpportunityObjective;
      priority: OpportunityPriority;
      modelId?: JourneyModelId;
    },
  ) {
    return this.client.request<StudentOpportunityRelationship>(
      `/students/me/opportunity-relationships/${opportunityId}`,
      {
        method: "PUT",
        body: JSON.stringify({
          modelId: input.modelId ?? "application",
          objective: input.objective,
          priority: input.priority,
          expectedVersion: input.expectedVersion,
          idempotencyKey: input.idempotencyKey,
          sourceChannel: input.sourceChannel ?? "website",
        }),
      },
    );
  }

  update(
    opportunityId: number,
    input: MutationMetadata & {
      objective?: OpportunityObjective;
      priority?: OpportunityPriority;
      applicationResult?: ApplicationResult;
      completed?: boolean;
      workflowStage?: OpportunityWorkflowStage | null;
    },
  ) {
    return this.client.request<StudentOpportunityRelationship>(
      `/students/me/opportunity-relationships/${opportunityId}`,
      {
        method: "PATCH",
        body: JSON.stringify({
          ...input,
          sourceChannel: input.sourceChannel ?? "website",
        }),
      },
    );
  }

  updateChecklist(
    opportunityId: number,
    completedItemIds: string[],
    metadata: MutationMetadata = {},
  ) {
    return this.client.request<StudentOpportunityRelationship>(
      `/students/me/opportunity-relationships/${opportunityId}/checklist`,
      {
        method: "PATCH",
        body: JSON.stringify({
          completedItemIds,
          ...metadata,
          sourceChannel: metadata.sourceChannel ?? "website",
        }),
      },
    );
  }

  markOfficialVisit(
    opportunityId: number,
    metadata: MutationMetadata = {},
  ) {
    return this.client.request<StudentOpportunityRelationship>(
      `/students/me/opportunity-relationships/${opportunityId}/official-visit`,
      {
        method: "POST",
        body: JSON.stringify({
          ...metadata,
          sourceChannel: metadata.sourceChannel ?? "website",
        }),
      },
    );
  }

  sendFeedback(
    opportunityId: number,
    input: MutationMetadata & {
      feedbackScore: -1 | 0 | 1;
      recommendationId?: string;
      surface?: string;
    },
  ) {
    return this.client.request<RecommendationFeedback>(
      `/students/me/opportunity-relationships/${opportunityId}/feedback`,
      {
        method: "POST",
        body: JSON.stringify({
          feedbackScore: input.feedbackScore,
          recommendationId: input.recommendationId,
          surface: input.surface,
          idempotencyKey: input.idempotencyKey,
          sourceChannel: input.sourceChannel ?? "website",
        }),
      },
    );
  }

  remove(opportunityId: number, metadata: MutationMetadata = {}) {
    const params = new URLSearchParams();
    if (metadata.expectedVersion != null) {
      params.set("expectedVersion", String(metadata.expectedVersion));
    }
    if (metadata.idempotencyKey) {
      params.set("idempotencyKey", metadata.idempotencyKey);
    }
    params.set("sourceChannel", metadata.sourceChannel ?? "website");
    return this.client.request<StudentOpportunityRelationship>(
      `/students/me/opportunity-relationships/${opportunityId}?${params}`,
      { method: "DELETE" },
    );
  }
}
