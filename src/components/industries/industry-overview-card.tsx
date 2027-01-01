import Image from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { getProject, type Industry } from "@/lib/home-content";
import { industryDetails } from "@/lib/industry-details";
import { industryPath } from "@/lib/site";
import styles from "./industry-overview-card.module.css";

export function IndustryOverviewCard({ industry, index }: { industry: Industry; index: number }) {
  const details = industryDetails[industry.slug];
  const project = getProject(industry.project);

  return (
    <article className={styles.card} aria-labelledby={`industry-${industry.slug}`}>
      <div className={styles.content}>
        <div className={styles.label}>
          <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="eyebrow">Current focus</span>
        </div>

        <h3 id={`industry-${industry.slug}`}>{industry.name}</h3>
        <p className={styles.description}>{industry.description}</p>

        <div className={styles.audience}>
          <p className="eyebrow">For businesses such as</p>
          <p>{details.audience}</p>
        </div>

        <div className={styles.priorities}>
          <p className="eyebrow">Three priorities</p>
          <ol>
            {details.needs.map((need, priorityIndex) => (
              <li key={need.title}>
                <span aria-hidden="true">0{priorityIndex + 1}</span>
                <strong>{need.title}</strong>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.action}>
          <ButtonLink href={industryPath(industry.slug)}>{details.action}</ButtonLink>
        </div>
      </div>

      <div className={`${styles.example} ${styles[project.tone]}`}>
        <div className={styles.exampleTop}>
          <p className="eyebrow">Concept example</p>
          <span>Independent concept</span>
        </div>

        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.projectLink}
          aria-label={`View live demo: ${project.name} (opens in a new tab)`}
        >
          <div className={styles.imageFrame}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={750}
              sizes="(max-width: 800px) 80vw, (max-width: 1440px) 38vw, 550px"
              className={styles.preview}
            />
          </div>
          <span className={styles.projectCaption}>
            <span><strong>{project.name}</strong><small>View live demo</small></span>
            <span className={styles.arrow}><Arrow diagonal /></span>
          </span>
        </a>
      </div>
    </article>
  );
}
