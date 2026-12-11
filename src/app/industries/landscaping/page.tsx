import { IndustryPage } from "@/components/pages/industry-page";
import { getIndustry } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";

const industry = getIndustry("landscaping");
export const metadata = pageMetadata(industry.name, industry.description);

export default function Page() {
  return <IndustryPage industry={industry} />;
}
