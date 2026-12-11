import Image from "next/image";
import Link from "next/link";
import { PageShell } from "./page-shell";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import type { Project } from "@/lib/home-content";
import { industries, selectedProjects } from "@/lib/home-content";
import { projectDetails } from "@/lib/project-details";
import { industryPath, projectPath, routes } from "@/lib/site";
import styles from "./project-page.module.css";

export function ProjectPage({ project }: { project: Project }) {
  const study = projectDetails[project.id];
  const industry = industries.find((item) => item.project === project.id);
  const next = selectedProjects.find((item) => item.id !== project.id);

  return (
    <PageShell
      label={project.name}
      title={project.name}
      description={project.description}
      parents={[{ label: "Work", href: routes.work }]}
      introActions={
        <a className={styles.demoLink} href={project.href} target="_blank" rel="noopener noreferrer"
          aria-label={`${project.linkLabel}: ${project.name} (opens in a new tab)`}>
          {project.linkLabel} <Arrow diagonal />
        </a>
      }
    >
      <section className={styles.overview} aria-label="Project overview">
        <dl className={styles.projectFacts}>
          <div><dt>Industry</dt><dd>{project.category}</dd></div>
          <div><dt>Discipline</dt><dd>Website design &amp; development</dd></div>
          <div><dt>Project type</dt><dd>{project.kind}</dd></div>
        </dl>
        <figure className={`${styles.heroPreview} ${styles[project.tone]}`}>
          <div className={styles.previewLabel}>
            <span>Clever Fennec Studio / Work</span>
            <span>Homepage / Desktop</span>
          </div>
          <Image src={project.image} alt={project.imageAlt} loading="eager" width={1200} height={750} sizes="(max-width: 900px) 85vw, (max-width: 1440px) 84vw, 1200px" className={styles.heroImage} />
          <figcaption>Actual website preview / {project.kind}</figcaption>
        </figure>
        <p className={styles.note}>Self-initiated portfolio concept, not commissioned client work.</p>
      </section>

      <section className={styles.brief} aria-labelledby="brief-heading">
        <div className={styles.sectionLabel}>
          <p className="eyebrow">01 / The brief</p>
          <h2 id="brief-heading">{study.headline}</h2>
        </div>
        <div className={styles.briefContent}>
          <p className={styles.bodyText}>{study.brief}</p>
          <div className={styles.audience}>
            <p className="eyebrow">Designed for</p>
            <p>{study.audience}</p>
          </div>
          <div className={styles.scope}>
            <p className="eyebrow">Concept scope</p>
            <ul>{study.scope.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className={styles.decisions} aria-labelledby="decisions-heading">
        <div className={styles.decisionsHeading}>
          <p className="eyebrow">02 / Design decisions</p>
          <h2 id="decisions-heading">Why it is designed this way<span>.</span></h2>
        </div>
        <ol className={styles.decisionList}>
          {study.decisions.map((decision, index) => (
            <li key={decision.title}>
              <span className={styles.decisionNumber} aria-hidden="true">0{index + 1}</span>
              <h3>{decision.title}</h3>
              <p>{decision.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.journey} aria-labelledby="journey-heading">
        <div className={styles.journeyHeading}>
          <div className={styles.sectionLabel}>
            <p className="eyebrow">03 / The experience</p>
            <h2 id="journey-heading">{study.journey.title}</h2>
          </div>
          <p className={styles.bodyText}>{study.journey.description}</p>
        </div>
        <div className={`${styles.journeyVisuals} ${styles[project.tone]}`}>
          <figure className={styles.desktopCapture}>
            <Image {...study.journey.desktop} alt={study.journey.desktop.alt} sizes="(max-width: 800px) 85vw, (max-width: 1440px) 61vw, 850px" className={styles.capture} />
            <figcaption>Desktop / Website excerpt</figcaption>
          </figure>
          <figure className={styles.mobileCapture}>
            <Image {...study.journey.mobile} alt={study.journey.mobile.alt} sizes="(max-width: 800px) 75vw, (max-width: 1440px) 22vw, 300px" className={styles.capture} />
            <figcaption>Mobile / Interaction excerpt</figcaption>
          </figure>
        </div>
        <p className={styles.limitation}><span className="eyebrow">Prototype note</span>{study.journey.limitation}</p>
      </section>

      <section className={styles.takeaway} aria-labelledby="takeaway-heading">
        <div>
          <p className="eyebrow">04 / What this demonstrates</p>
          <h2 id="takeaway-heading">Designed around real needs<span>.</span></h2>
        </div>
        <div className={styles.takeawayCopy}>
          <p>{study.takeaway}</p>
          <p className={styles.note}>The concept has not been evaluated against real client or business performance metrics.</p>
          {industry && <Link className={styles.lightLink} href={industryPath(industry.slug)}>Explore {industry.name.toLowerCase()} <Arrow /></Link>}
        </div>
      </section>

      {next && (
        <section className={styles.related} aria-labelledby="related-heading">
          <div>
            <p className="eyebrow">Keep exploring</p>
            <h2 id="related-heading">More from the portfolio.</h2>
            <Link className={styles.textLink} href={routes.work}>All work <Arrow /></Link>
          </div>
          <Link href={projectPath(next.id)} className={styles.relatedProject}>
            <Image src={next.image} alt="" width={1200} height={750} sizes="(max-width: 600px) 85vw, 240px" />
            <span><small>{next.category}</small><strong>{next.name}</strong></span>
            <Arrow />
          </Link>
        </section>
      )}

      <section className={styles.contact} aria-labelledby="case-contact">
        <div>
          <p className="eyebrow">Your next project</p>
          <h2 id="case-contact">Have something in mind?</h2>
          <p>Tell us what your business needs. We can discuss a website shaped around your own goals.</p>
        </div>
        <ButtonLink href={routes.contact}>Discuss your project</ButtonLink>
      </section>
    </PageShell>
  );
}
