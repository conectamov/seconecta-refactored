import { getOpportunityDetail, opportunityIds } from "@/data/opportunity-details";
import type { OnboardingProfile } from "@/types/onboarding";

export type OnboardingRecommendationSummary = {
  compatibleOpportunities: number;
  openOpportunities: number;
  selectedSubjects: number;
  catalogSize: number;
};

export async function getOnboardingRecommendationSummary(profile: OnboardingProfile): Promise<OnboardingRecommendationSummary> {
  const opportunities = opportunityIds.map((id) => getOpportunityDetail(id)).filter((item) => item !== null);
  const terms = [...profile.themes, ...profile.opportunityTypes].map((term) => term.toLocaleLowerCase("pt-BR"));
  const compatible = opportunities.filter((opportunity) => {
    const searchable = `${opportunity.type} ${opportunity.title} ${opportunity.summary} ${opportunity.description}`.toLocaleLowerCase("pt-BR");
    return terms.some((term) => searchable.includes(term));
  });
  const selection = compatible.length ? compatible : opportunities;
  return {
    compatibleOpportunities: selection.length,
    openOpportunities: selection.filter((opportunity) => opportunity.applicationStatus === "open").length,
    selectedSubjects: profile.subjects.length,
    catalogSize: opportunities.length,
  };
}
