import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { getProject, type Industry } from "@/lib/home-content";
import { industryDetails } from "@/lib/industry-details";
import { industryPath, projectPath } from "@/lib/site";
import styles from "./industry-overview-card.module.css";

export function IndustryOverviewCard({ industry, index }: { industry: Industry; index: number }) {
  const details = industryDetails[industry.slug];
  const project = getProject(industry.project);

  return (
    <article className={styles.card} aria-labelledby={`industry-${industry.slug}`}>
      <div className={styles.content}>
        <div className={styles.label}>
          <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="eyebrow">Industry focus</span>
        </div>
        <h3 id={`industry-${industry.slug}`}>{industry.name}</h3>
        <p className={styles.description}>{industry.description}</p>
        <div className={styles.audience}>
          <p className="eyebrow">For businesses such as</p>
          <p>{details.audience}</p>
        </div>
        <div className={styles.needs}>
          <h4 className="eyebrow">What your website can support</h4>
          <ul>
            {details.needs.map((need) => (
              <li key={need.title}>
                <strong>{need.title}</strong>
                <p>{need.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.action}>
          <ButtonLink href={industryPath(industry.slug)}>{details.action}</ButtonLink>
        </div>
      </div>
      <div className={`${styles.example} ${styles[project.tone]}`}>
        <div className={styles.exampleTop}>
          <p className="eyebrow">An example in practice</p>
          <span>Independent concept</span>
        </div>
        <Link href={projectPath(project.id)} className={styles.projectLink}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1200}
            height={750}
            sizes="(max-width: 800px) 80vw, (max-width: 1440px) 38vw, 550px"
            className={styles.preview}
          />
          <span className={styles.projectCaption}>
            <span><strong>{project.name}</strong><small>Explore the case study</small></span>
            <span className={styles.arrow}><Arrow diagonal /></span>
          </span>
        </Link>
      </div>
    </article>
  );
}
