import { BrandMark } from "@/components/ui/brand-logo";
import styles from "./studio.module.css";

export function Studio() {
  return (
    <section id="about" tabIndex={-1} className={styles.section} aria-labelledby="studio-heading">
      <div className="container">
        <div className={styles.label}>
          <p className="eyebrow">04 / The studio</p>
          <span>Independent by choice.</span>
        </div>
        <div className={styles.layout}>
          <h2 id="studio-heading">
            Small studio.<br />Thoughtful work<span className={styles.period}>.</span>
          </h2>
          <div className={styles.copy}>
            <p className={styles.lead}>
              Good digital work begins with understanding the business behind it.
            </p>
            <p>
              Clever Fennec Studio is a founder-led digital studio based in Sri Lanka,
              working with an international outlook. We bring design and development
              together with a practical, straightforward approach.
            </p>
            <p>
              Our aim is to make websites that are clear, useful and easy to grow with,
              rather than adding complexity for its own sake.
            </p>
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
