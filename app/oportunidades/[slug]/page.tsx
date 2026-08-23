import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpportunityDetailPage } from "@/components/opportunity-detail/opportunity-detail-page";
import { getOpportunityDetailBySlug, opportunitySlugs } from "@/data/opportunity-details";
import { loadOpportunityGuide } from "@/services/opportunity-guide-markdown-service";
import { getCanonicalOpportunity, mapOpportunityDetail, mapOpportunityGuide } from "@/services/opportunity-catalog-service";
import { catalogApiEnabled } from "@/services/feature-flags";
import { generateOpportunityJsonLd, generateOpportunityMetadata, serializeJsonLd } from "@/services/opportunity-seo-service";

type OpportunityPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

export function generateStaticParams() {
  return catalogApiEnabled ? [] : opportunitySlugs.map((slug) => ({ slug }));
}

async function loadOpportunity(slug: string) {
  if (!catalogApiEnabled) {
    const opportunity = getOpportunityDetailBySlug(slug);
    return opportunity ? { opportunity, guide: await loadOpportunityGuide(opportunity) } : null;
  }
  const apiOpportunity = await getCanonicalOpportunity(slug);
  if (!apiOpportunity) return null;
  const opportunity = mapOpportunityDetail(apiOpportunity);
  return { opportunity, guide: mapOpportunityGuide(apiOpportunity, opportunity) };
}

export async function generateMetadata({ params }: OpportunityPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const result = await loadOpportunity(slug);
    return result ? generateOpportunityMetadata(result.opportunity) : {};
  } catch { return {}; }
}

export default async function OpportunityPage({ params }: OpportunityPageProps) {
  const { slug } = await params;
  const result = await loadOpportunity(slug);
  if (!result) notFound();
  const { opportunity, guide: guideDocument } = result;
  const jsonLd = generateOpportunityJsonLd(opportunity);

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
    <OpportunityDetailPage opportunity={opportunity} guideDocument={guideDocument} />
  </>;
}
