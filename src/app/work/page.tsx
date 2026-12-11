import Link from "next/link";
import { PageShell } from "@/components/pages/page-shell";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { PortfolioProject } from "@/components/work/portfolio-project";
import { selectedProjects } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./work.module.css";

const description = "A collection of independent website concepts exploring how design and development can help different businesses present their work, communicate clearly and welcome enquiries.";

export const metadata = pageMetadata("Work", description);

export default function WorkPage() {
  return (
    <PageShell label="Work" title="Ideas made real" description={description}>
      <section className={styles.gallery} aria-labelledby="portfolio-heading">
        <div className={styles.galleryHeader}>
          <div>
            <h2 id="portfolio-heading" className="eyebrow">Selected projects</h2>
            <span className={styles.count}>{String(selectedProjects.length).padStart(2, "0")} /</span>
          </div>
          <span>Studio portfolio / Independent concepts</span>
        </div>
        <div className={styles.projects}>
          {selectedProjects.map((project, index) => (
            <PortfolioProject key={project.id} project={project} index={index} />
          ))}
        </div>
        <p className={styles.note}>
          These are self-initiated studio concepts, not commissioned client projects.
          Each preview shows the actual website design.
        </p>
      </section>

      <section className={styles.context} aria-labelledby="context-heading">
        <div>
          <p className="eyebrow">Behind the work</p>
          <h2 id="context-heading">Different businesses.<br />Different priorities<span className={styles.period}>.</span></h2>
        </div>
        <div className={styles.contextCopy}>
          <p>An outdoor services business needs to show the quality of its projects. A dental practice needs to make treatment information and next steps easy to find. The approach changes with the business, not just the colour palette.</p>
          <Link href={routes.industries} className={styles.textLink}>Explore the industries <Arrow /></Link>
          <Link href={routes.services} className={styles.textLink}>See what we can build <Arrow /></Link>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="work-contact">
        <div className={styles.contactLabel}>
          <p className="eyebrow">Your next project</p>
          <span>Independent by design.</span>
        </div>
        <div className={styles.contactBody}>
          <div>
            <h2 id="work-contact">Something different in mind?</h2>
            <p>Tell us about your business. We can explore what a website could look like for you.</p>
          </div>
          <ButtonLink href={routes.contact}>Discuss your project</ButtonLink>
        </div>
      </section>
    </PageShell>
  );
}
