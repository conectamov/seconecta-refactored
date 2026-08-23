import type { MetadataRoute } from "next";
import { opportunityIds, getOpportunityDetail } from "@/data/opportunity-details";
import { getOpportunityCanonicalUrl, SITE_URL } from "@/services/opportunity-seo-service";
import { catalogApiEnabled } from "@/services/feature-flags";

export default function sitemap(): MetadataRoute.Sitemap {
  const opportunityPages = catalogApiEnabled ? [] : opportunityIds.flatMap((id) => {
    const opportunity = getOpportunityDetail(id);
    return opportunity ? [{
      url: getOpportunityCanonicalUrl(opportunity),
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    }] : [];
  });

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/explorar`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    ...opportunityPages,
  ];
}
