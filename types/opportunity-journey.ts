/** A minimal, browser-local bookmark. Catalog facts live in OpportunityDetail. */
export type OpportunityJourney = {
  opportunityId: number;
  savedAt: string;
  version?: number;
  stage?: string;
};

export type SavedOpportunity = OpportunityJourney;
