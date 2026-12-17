import Link from "next/link";
import { routes } from "@/lib/site";
import { Arrow } from "@/components/ui/arrow";
import { BrandMark } from "@/components/ui/brand-logo";
import styles from "./studio.module.css";

export function Studio() {
  return (
    <section id="about" tabIndex={-1} className={styles.section} aria-labelledby="studio-heading">
      <div className="container">
        <div className={styles.label}>
          <p className="eyebrow">04 / The studio</p>
          <span>Founder-led / Sri Lanka</span>
        </div>
        <div className={styles.layout}>
          <div className={styles.statement}>
            <h2 id="studio-heading">
              Independent studio.<br />Personal approach<span className={styles.period}>.</span>
            </h2>
            <p className={styles.detail}>
              <span aria-hidden="true" /> Based in Sri Lanka, working internationally.
            </p>
          </div>
          <div className={styles.copy}>
            <p className={styles.lead}>
              Work directly with the person thinking through, designing and building your website.
            </p>
            <p>
              I&apos;m Sanjeewa, founder of Clever Fennec Studio. I combine design and
              software development to create clear, well-built websites around the
              business behind them.
            </p>
            <p>
              That keeps communication direct, decisions close to the work and the
              project focused on what actually matters.
            </p>
            <Link className={styles.studioLink} href={routes.about}>Meet the studio <Arrow /></Link>
            <div className={styles.signature}>
              <span className={styles.mark} aria-hidden="true"><BrandMark /></span>
              <div>
                <strong>Sanjeewa Vipula Kumara</strong>
                <span>Founder &amp; developer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
