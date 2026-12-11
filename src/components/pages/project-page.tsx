import Image from "next/image";
import Link from "next/link";
import { PageCallout, PageShell } from "./page-shell";
import { Arrow } from "@/components/ui/arrow";
import type { Project } from "@/lib/home-content";
import { industries } from "@/lib/home-content";
import { industryPath, routes } from "@/lib/site";
import styles from "./page-content.module.css";

export function ProjectPage({ project }: { project: Project }) {
  const industry = industries.find((item) => item.project === project.id);
  return (
    <PageShell
      label={project.name}
      title={project.name}
      description={project.description}
      parents={[{ label: "Work", href: routes.work }]}
    >
      <figure className={styles.preview}>
        <Image src={project.image} alt={project.imageAlt} loading="eager" width={1200} height={750} sizes="(max-width: 760px) 85vw, 1100px" />
        <figcaption>Homepage preview — self-initiated studio concept, not commissioned client work.</figcaption>
      </figure>
      <section className={styles.section}>
        <p className="eyebrow">{project.category}</p>
        <h2>About this concept</h2>
        <p>{project.description}</p>
        <a className={styles.textLink} href={project.href} target="_blank" rel="noopener noreferrer">
          {project.linkLabel} (opens in a new tab) <Arrow diagonal />
        </a>
        {industry && <Link className={styles.textLink} href={industryPath(industry.slug)}>Explore {industry.name.toLowerCase()} <Arrow /></Link>}
        <Link className={styles.textLink} href={routes.work}>All work <Arrow /></Link>
      </section>
      <PageCallout />
    </PageShell>
  );
}
