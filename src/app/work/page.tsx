import Link from "next/link";
import { WorkHero } from "./work-hero";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { PortfolioProject } from "@/components/work/portfolio-project";
import { selectedProjects } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./work.module.css";

const description = "Selected independent website concepts showing how thoughtful design and development can respond to different businesses, audiences and customer journeys.";

export const metadata = pageMetadata("Work", description);

export default function WorkPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <WorkHero />
      <div className={`container ${styles.workContent}`}>
      <section id="selected-work" tabIndex={-1} className={styles.gallery} aria-labelledby="portfolio-heading">
        <div className={styles.galleryHeader}>
          <div>
            <h2 id="portfolio-heading" className="eyebrow">Selected case studies</h2>
            <span className={styles.count}>{String(selectedProjects.length).padStart(2, "0")} /</span>
          </div>
          <span>Independent concepts / Actual interface work</span>
        </div>
        <div className={styles.projects}>
          {selectedProjects.map((project, index) => (
            <PortfolioProject key={project.id} project={project} index={index} />
          ))}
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
