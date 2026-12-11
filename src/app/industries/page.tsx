import { PageCallout, PageShell } from "@/components/pages/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import styles from "@/components/pages/page-content.module.css";
import { industries } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { industryPath } from "@/lib/site";

const description = "Explore website approaches for landscaping and outdoor service businesses, dental and healthcare practices, and the needs behind each.";

export const metadata = pageMetadata("Industries", description);

export default function IndustriesPage() {
  return (
    <PageShell label="Industries" title="Different needs. Considered solutions" description={description}>
      <div className={styles.grid}>
        {industries.map((industry) => (
          <section className={styles.panel} key={industry.slug}>
            <h2>{industry.name}</h2>
            <p>{industry.description}</p>
            <ul className={styles.list}>{industry.focus.map((item) => <li key={item}>{item}</li>)}</ul>
            <ButtonLink href={industryPath(industry.slug)} variant="secondary">Explore {industry.slug === "dental" ? "healthcare" : "outdoor services"}</ButtonLink>
          </section>
        ))}
      </div>
      <PageCallout title="In a different industry?" />
    </PageShell>
  );
}
