import Link from "next/link";
import { PageShell } from "@/components/pages/page-shell";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { IndustryOverviewCard } from "@/components/industries/industry-overview-card";
import { industries } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./industries.module.css";

const description = "Website design starts with the needs of your business and the people you serve. Explore our current focus on outdoor services and dental practices, with room for different businesses.";

export const metadata = pageMetadata("Industries", description);

const principles = [
  { title: "What do people need to know?", description: "Make the most useful information easy to find, whether that is a service, a project, a location or what to expect." },
  { title: "What should visitors do next?", description: "Design the route to an enquiry, a call or an approved booking service around the way your business works." },
  { title: "What needs to stay current?", description: "Plan the pages and content that will need updating so the website remains useful as your business changes." },
] as const;

export default function IndustriesPage() {
  return (
    <PageShell label="Industries" title="Different needs. Considered solutions" description={description}>
      <section aria-labelledby="industry-focus" className={styles.focus}>
        <div className={styles.focusHeader}>
          <div>
            <p className="eyebrow">Current focus / {String(industries.length).padStart(2, "0")}</p>
            <h2 id="industry-focus">Start with your industry<span>.</span></h2>
          </div>
          <p>These are the first industries we&apos;re exploring through independent website concepts. Each has its own priorities, audiences and ways of working.</p>
        </div>
        <div className={styles.grid}>
          {industries.map((industry, index) => <IndustryOverviewCard key={industry.slug} industry={industry} index={index} />)}
        </div>
        <p className={styles.note}>The examples are self-initiated studio concepts, not commissioned client projects.</p>
      </section>

      <section className={styles.principles} aria-labelledby="industry-principles">
        <div className={styles.principlesHeader}>
          <div>
            <p className="eyebrow">The approach behind the work</p>
            <h2 id="industry-principles">A website that fits the way you work<span>.</span></h2>
          </div>
          <p>Different businesses need different websites. These three questions are a starting point for planning the right design and functionality.</p>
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
            <p>You don&apos;t have to fit into either category. Tell us about your business, what you need and where your website could be more useful.</p>
          </div>
          <ButtonLink href={routes.contact}>Let&apos;s discuss your business</ButtonLink>
        </div>
      </section>
    </PageShell>
  );
}
