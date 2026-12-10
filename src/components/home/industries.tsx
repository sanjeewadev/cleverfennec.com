import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { industries } from "@/lib/home-content";
import styles from "./industries.module.css";

export function Industries() {
  return (
    <section id="industries" className={styles.section} aria-labelledby="industries-heading">
      <p className="eyebrow">03 / Who we design for</p>
      <div className={styles.intro}>
        <h2 id="industries-heading">Designed for the way your business works.</h2>
        <p>
          Every business has different needs. These are two areas our current
          concepts explore, with room to work across other industries too.
        </p>
      </div>
      <div className={styles.grid}>
        {industries.map((industry, index) => (
          <article className={styles.industry} key={industry.name}>
            <span className={styles.number} aria-hidden="true">
              0{index + 1}
            </span>
            <h3>{industry.name}</h3>
            <p>{industry.description}</p>
            <ul className={styles.focus} aria-label="Website features">
              {industry.focus.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link className={styles.example} href={`/#${industry.project}`}>
              {industry.example}<Arrow />
            </Link>
          </article>
        ))}
      </div>
      <p className={styles.other}>
        In a different industry? <Link href="/#contact">Let&apos;s talk about your business.</Link>
      </p>
    </section>
  );
}
