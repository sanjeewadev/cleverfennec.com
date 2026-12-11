import { IndustryPage } from "@/components/pages/industry-page";
import { getIndustry } from "@/lib/home-content";
import { industryLandings } from "@/lib/industry-landing";
import { pageMetadata } from "@/lib/page-metadata";

const industry = getIndustry("landscaping");
const landing = industryLandings[industry.slug];
export const metadata = pageMetadata(landing.metaTitle, landing.metaDescription);

export default function Page() {
  return <IndustryPage industry={industry} />;
}
