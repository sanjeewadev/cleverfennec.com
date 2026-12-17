import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import type { Project } from "@/lib/home-content";
import { projectPath } from "@/lib/site";
import styles from "./portfolio-project.module.css";

export function PortfolioProject({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={styles.project} aria-labelledby={`portfolio-${project.id}`}>
      <figure className={`${styles.preview} ${styles[project.tone]}`}>
        <div className={styles.previewTop}>
          <span>CF / {number}</span>
          <span>Website design &amp; development</span>
        </div>
        <div className={styles.imageFrame}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1200}
            height={750}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(max-width: 900px) 86vw, (max-width: 1440px) 53vw, 790px"
            className={styles.image}
          />
        </div>
        <figcaption className={styles.previewBottom}>
          <span>Homepage preview</span>
          <span>{project.kind}</span>
        </figcaption>
      </figure>
      <div className={styles.details}>
        <div className={styles.meta}>
          <span className={styles.number} aria-hidden="true">{number}</span>
          <span>{project.category}</span>
        </div>
        <h3 id={`portfolio-${project.id}`}>{project.name}</h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.focus}>
          <p className="eyebrow">Design focus</p>
          <ul>
            {project.focus.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className={styles.actions}>
          <Link
            href={projectPath(project.id)}
            className={styles.projectLink}
            aria-label={`View case study: ${project.name}`}
          >
            View case study <span aria-hidden="true"><Arrow /></span>
          </Link>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalLink}
            aria-label={`${project.linkLabel}: ${project.name} (opens in a new tab)`}
          >
            {project.linkLabel} <Arrow diagonal />
          </a>
        </div>
      </div>
    </article>
  );
}
