import { Approach } from "@/components/home/approach";
import { PageCallout, PageShell } from "@/components/pages/page-shell";
import styles from "@/components/pages/page-content.module.css";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Clever Fennec Studio is an independent, founder-led digital studio based in Sri Lanka, working with businesses internationally.";

export const metadata = pageMetadata("About", description);

export default function AboutPage() {
  return (
    <PageShell label="About" title="Independent studio. Personal approach" description={description}>
      <section className={styles.row}>
        <div className={styles.stack}>
          <p className="eyebrow">Founder &amp; developer</p>
          <h2>Sanjeewa Vipula Kumara</h2>
        </div>
        <div className={styles.stack}>
          <p>I&apos;m Sanjeewa, the founder of Clever Fennec Studio. I bring design and software development together to create websites that fit the business behind them.</p>
          <p>My approach is straightforward: understand what you need, agree on the work, and build something clear, useful and easy to maintain.</p>
        </div>
      </section>
      <Approach />
      <PageCallout />
    </PageShell>
  );
}
