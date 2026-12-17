import Link from "next/link";
import { PageShell } from "@/components/pages/page-shell";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { IndustryOverviewCard } from "@/components/industries/industry-overview-card";
import { industries } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./industries.module.css";

const description = "Explore Clever Fennec Studio's current industry focus: landscaping and outdoor services, plus dental and healthcare practices. Different businesses need different website priorities.";

export const metadata = pageMetadata("Industries", description);

const principles = [
  { title: "What do people need to know?", description: "Make the most useful information easy to find, whether that is a service, project, location or what to expect." },
  { title: "What should visitors do next?", description: "Design the route to an enquiry, call or approved booking service around the way the business actually works." },
  { title: "What needs to stay current?", description: "Plan the pages and content that will change so the website stays useful after launch." },
] as const;

export default function IndustriesPage() {
  return (
    <PageShell label="Industries" title="Different needs. Considered solutions" description={description}>
      <section aria-labelledby="industry-focus" className={styles.focus}>
        <div className={styles.focusHeader}>
          <div>
            <p className="eyebrow">Current focus / {String(industries.length).padStart(2, "0")}</p>
            <h2 id="industry-focus">Two industries. Different jobs to do<span>.</span></h2>
          </div>
          <p>
            These are the first markets we&apos;re exploring through independent website concepts.
            They are useful starting points—not limits on who Clever Fennec can work with.
          </p>
        </div>

        <div className={styles.grid}>
          {industries.map((industry, index) => (
            <IndustryOverviewCard key={industry.slug} industry={industry} index={index} />
          ))}
        </div>

        <p className={styles.note}>
          The examples are self-initiated studio concepts, not commissioned client projects.
        </p>
      </section>

      <section className={styles.principles} aria-labelledby="industry-principles">
        <div className={styles.principlesHeader}>
          <div>
            <p className="eyebrow">The approach behind the work</p>
            <h2 id="industry-principles">Start with the business, not a template<span>.</span></h2>
          </div>
          <p>
            Industry context matters, but the goal is not to force every business into the same pattern.
            These three questions help shape the right information, interactions and ongoing care.
          </p>
        </div>

        <ol className={styles.questions}>
          {principles.map((principle, index) => (
            <li key={principle.title}>
              <span className={styles.questionNumber} aria-hidden="true">0{index + 1}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </li>
          ))}
        </ol>

        <Link href={routes.services} className={styles.lightLink}>Explore our services <Arrow /></Link>
      </section>

      <section className={styles.contact} aria-labelledby="industry-contact">
        <div className={styles.contactLabel}>
          <p className="eyebrow">Beyond our current focus</p>
          <span>Independent by design.</span>
        </div>
        <div className={styles.contactBody}>
          <div>
            <h2 id="industry-contact">In a different industry?</h2>
            <p>
              You do not need to fit either category. Tell us what your business does, what customers need from the website and where the current experience falls short.
            </p>
          </div>
          <ButtonLink href={routes.contact}>Discuss your project</ButtonLink>
        </div>
      </section>
    </PageShell>
  );
}
