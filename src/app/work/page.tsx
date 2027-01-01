import Link from "next/link";
import { WorkHero } from "./work-hero";
import { FinalCtaMotion } from "./final-cta-motion";
import { PhilosophyMotion } from "./philosophy-motion";
import { SelectedProjectsMotion } from "./selected-projects-motion";
import { Arrow } from "@/components/ui/arrow";
import Image from "next/image";
import { projectDetails } from "@/lib/project-details";
import { workProjects } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { projectPath, routes } from "@/lib/site";
import styles from "./work.module.css";

const description = "Selected client work and independent website concepts showing how thoughtful design and development can respond to different businesses, audiences and customer journeys.";

export const metadata = pageMetadata("Work", description);

export default function WorkPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.workPage}>
      <WorkHero />
      <div className={`container ${styles.workContent}`}>
      <section id="selected-work" tabIndex={-1} className={styles.gallery} aria-labelledby="portfolio-heading">
        <SelectedProjectsMotion />
        <div className={styles.selectedTop}><p>01 / Selected projects</p></div>
        <div className={styles.selectedIntro}>
          <h2 id="portfolio-heading">Different challenges.{" "}<span>Considered solutions.</span></h2>
          <p>Exploring how thoughtful design can respond to different businesses, audiences and digital needs.</p>
        </div>
        <div className={styles.editorialProjects}>
          {workProjects.map((project, index) => {
            const client = project.kind === "Client project";
            const secondary = client ? project.lessonsPreview : projectDetails[project.id].journey.mobile;
            const href = client ? project.href : projectPath(project.id);
            return (
              <article key={project.id} className={styles.editorialProject} aria-labelledby={`selected-${project.id}`}>
                <div className={styles.projectTop}><span>{String(index + 1).padStart(2, "0")} / {project.kind}</span></div>
                <div className={`${styles.projectLayout} ${index % 2 ? styles.projectReverse : ""}`}>
                  <Link href={href} target={client ? "_blank" : undefined} rel={client ? "noopener noreferrer" : undefined} className={`${styles.projectVisual} ${client ? styles.projectBeauty : index % 2 ? styles.projectIvory : styles.projectSage}`} aria-label={client ? `Visit ${project.name} website (opens in a new tab)` : `Explore ${project.name} case study`}>
                    <div className={styles.projectDesktop}><Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 800px) 80vw, 48vw" /></div>
                    <div className={`${styles.projectMobile}${client ? ` ${styles.projectSecondary}` : ""}`}><Image src={secondary.src} alt={secondary.alt} width={secondary.width} height={secondary.height} sizes={client ? "(max-width: 800px) 38vw, 23vw" : "(max-width: 800px) 18vw, 11vw"} /></div>
                    <span className={styles.projectCursor} aria-hidden="true">{client ? "Visit website" : "View project"}</span>
                  </Link>
                  <div className={styles.projectCopy}>
                    <p className={styles.projectCategory}>{project.category}</p>
                    <h3 id={`selected-${project.id}`}>{project.name}</h3>
                    <p>{client ? project.description : index === 0 ? "A project-led digital experience designed around outdoor spaces and clear customer journeys." : "A welcoming digital experience focused on clarity, treatment information and patient enquiries."}</p>
                    <ul className={styles.projectFocus} aria-label="Design focus">
                      {project.focus.map((focus) => <li key={focus}>{focus}</li>)}
                    </ul>
                    <div className={styles.projectActions}>
                      {!client && <Link href={href} className={styles.caseLink} aria-label={`Explore case study: ${project.name}`}>Explore case study <Arrow diagonal /></Link>}
                      <a href={project.href} target="_blank" rel="noopener noreferrer" className={client ? styles.caseLink : styles.textLink} aria-label={`${project.linkLabel}: ${project.name} (opens in a new tab)`}>{project.linkLabel} <Arrow diagonal /></a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <aside className={styles.conceptNote} aria-label="About these projects">
          <span>About these projects</span>
          <p>Terrain and Forma are self-initiated studio concepts, not commissioned client projects. Their case studies explain the design decisions and prototype limitations. J.GLOW Makeup is a client project with a live website.</p>
        </aside>
      </section>
      </div>

      <section className={styles.philosophy} aria-labelledby="context-heading">
        <PhilosophyMotion />
        <div className="container">
        <div className={styles.philosophyLabel}>
          <p><span aria-hidden="true" />02 / Behind the work</p>
        </div>
        <div className={styles.philosophyIntro}>
          <h2 id="context-heading">Good design is intentional. <span>Every detail has a purpose.</span></h2>
          <p>We believe digital experiences should do more than look good. They should solve problems, communicate clearly and make meaningful connections.</p>
        </div>
        <ol className={styles.philosophyPrinciples}>
          {[
            { title: "Purpose first.", description: "Design begins with understanding what needs to be achieved.", icon: "target" },
            { title: "Clarity always.", description: "Remove unnecessary complexity. Make every interaction meaningful.", icon: "layers" },
            { title: "Considered details.", description: "From typography to functionality, every decision matters.", icon: "scan" },
          ].map((principle, index) => (
            <li key={principle.icon}>
              <div className={styles.principleTop}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {principle.icon === "target" ? <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></> : principle.icon === "layers" ? <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></> : <><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /><rect x="8" y="8" width="8" height="8" /></>}
                </svg>
              </div>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </li>
          ))}
        </ol>
        <div className={styles.philosophyFoot}><span>Independent thinking.</span><span>Intentional design.</span></div>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="work-contact">
        <FinalCtaMotion />
        <div className="container">
        <div className={styles.finalCtaLabel}>
          <p>03 / Your next project</p>
        </div>
        <div className={styles.finalCtaBody}>
          <h2 id="work-contact">Your idea.{" "}<span>Our next challenge.</span></h2>
          <div className={styles.finalCtaCopy}>
            <p>Let&apos;s create something thoughtful, purposeful and genuinely right for your business.</p>
            <Link href={routes.contact} className={styles.finalCtaLink}>
              <span className={styles.finalCtaArrow}><Arrow diagonal /></span>
              Discuss your project
            </Link>
          </div>
        </div>
        <div className={styles.finalCtaFoot}><span>Clever by nature.</span><span>Thoughtful by design.</span></div>
        </div>
      </section>
    </main>
  );
}
