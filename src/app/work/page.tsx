import Link from "next/link";
import { WorkHero } from "./work-hero";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import Image from "next/image";
import { projectDetails } from "@/lib/project-details";
import { selectedProjects } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { projectPath, routes } from "@/lib/site";
import styles from "./work.module.css";

const description = "Selected independent website concepts showing how thoughtful design and development can respond to different businesses, audiences and customer journeys.";

export const metadata = pageMetadata("Work", description);

export default function WorkPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <WorkHero />
      <div className={`container ${styles.workContent}`}>
      <section id="selected-work" tabIndex={-1} className={styles.gallery} aria-labelledby="portfolio-heading">
        <div className={styles.selectedTop}><p>01 / Selected projects</p><Arrow diagonal /></div>
        <div className={styles.selectedIntro}>
          <h2 id="portfolio-heading">Different challenges.<span>Considered solutions.</span></h2>
          <p>Exploring how thoughtful design can respond to different businesses, audiences and digital needs.</p>
        </div>
        <div className={styles.editorialProjects}>
          {selectedProjects.map((project, index) => {
            const mobile = projectDetails[project.id].journey.mobile;
            return (
              <article key={project.id} className={styles.editorialProject} aria-labelledby={`selected-${project.id}`}>
                <div className={styles.projectTop}><span>{String(index + 1).padStart(2, "0")} / {project.kind}</span><Arrow diagonal /></div>
                <div className={`${styles.projectLayout} ${index % 2 ? styles.projectReverse : ""}`}>
                  <Link href={projectPath(project.id)} className={`${styles.projectVisual} ${index % 2 ? styles.projectIvory : styles.projectSage}`} aria-label={`Explore ${project.name} case study`}>
                    <div className={styles.projectDesktop}><Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 800px) 80vw, 48vw" /></div>
                    <div className={styles.projectMobile}><Image src={mobile.src} alt={mobile.alt} width={mobile.width} height={mobile.height} sizes="(max-width: 800px) 22vw, 13vw" /></div>
                  </Link>
                  <div className={styles.projectCopy}>
                    <p className={styles.projectCategory}>{project.category}</p>
                    <h3 id={`selected-${project.id}`}>{project.name}</h3>
                    <p>{index === 0 ? "A project-led digital experience designed around outdoor spaces and clear customer journeys." : "A welcoming digital experience focused on clarity, treatment information and patient enquiries."}</p>
                    <Link href={projectPath(project.id)} className={styles.caseLink}>Explore case study <Arrow diagonal /></Link>
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className={styles.textLink}>{project.linkLabel} <Arrow diagonal /></a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className={styles.note}>
          Self-initiated studio concepts, not commissioned client projects. The case studies explain the thinking, interface decisions and prototype limitations behind each piece.
        </p>
      </section>

      <section className={styles.context} aria-labelledby="context-heading">
        <div>
          <p className="eyebrow">Behind the work</p>
          <h2 id="context-heading">Different businesses.<br />Different priorities<span className={styles.period}>.</span></h2>
        </div>
        <div className={styles.contextCopy}>
          <p>
            Terrain needs visual proof, clear services and a simple route to an estimate.
            Forma needs calm information architecture and an understandable path towards contact.
            The design changes with the job the website needs to do—not just the colour palette.
          </p>
          <Link href={routes.industries} className={styles.textLink}>Explore the industries <Arrow /></Link>
          <Link href={routes.services} className={styles.textLink}>Explore our services <Arrow /></Link>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="work-contact">
        <div className={styles.contactLabel}>
          <p className="eyebrow">Your next project</p>
          <span>Independent by design.</span>
        </div>
        <div className={styles.contactBody}>
          <div>
            <h2 id="work-contact">Have a website challenge of your own?</h2>
            <p>Tell us about your business, what the website needs to do and where the current experience falls short.</p>
          </div>
          <ButtonLink href={routes.contact}>Discuss your project</ButtonLink>
        </div>
      </section>
    </div>
    </main>
  );
}
