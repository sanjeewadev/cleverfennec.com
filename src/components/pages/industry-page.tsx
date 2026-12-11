import Link from "next/link";
import { PageCallout, PageShell } from "./page-shell";
import { Arrow } from "@/components/ui/arrow";
import { getProject, type Industry } from "@/lib/home-content";
import { projectPath, routes } from "@/lib/site";
import styles from "./page-content.module.css";

export function IndustryPage({ industry }: { industry: Industry }) {
  const project = getProject(industry.project);
  return (
    <PageShell label={industry.name} title={industry.name} description={industry.description} parents={[{ label: "Industries", href: routes.industries }]}>
      <div className={styles.grid}>
        <section className={styles.panel}>
          <h2>What a website can help with</h2>
          <ul className={styles.list}>{industry.focus.map((item) => <li key={item}>{item}</li>)}</ul>
          <Link className={styles.textLink} href={routes.services}>Explore our services <Arrow /></Link>
        </section>
        <section className={styles.panel}>
          <p className="eyebrow">Studio concept</p>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
          <Link className={styles.textLink} href={projectPath(project.id)}>{industry.example} <Arrow /></Link>
        </section>
      </div>
      <PageCallout />
    </PageShell>
  );
}
