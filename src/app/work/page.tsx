import { PageCallout, PageShell } from "@/components/pages/page-shell";
import { ProjectGrid } from "@/components/work/project-grid";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Explore our independent website concepts for outdoor services and dental practices, built to demonstrate practical design and development.";

export const metadata = pageMetadata("Work", description);

export default function WorkPage() {
  return (
    <PageShell label="Work" title="Ideas made real" description={description}>
      <div><ProjectGrid eager /></div>
      <PageCallout />
    </PageShell>
  );
}
