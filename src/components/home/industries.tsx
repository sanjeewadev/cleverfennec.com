import { Arrow } from "@/components/ui/arrow";
import { industries } from "@/lib/home-content";
import styles from "./industries.module.css";

export function Industries() {
  return (
    <section id="industries" tabIndex={-1} className={styles.section} aria-labelledby="industries-heading">
      <div className={styles.panel}>
        <p className="eyebrow">03 / Who we design for</p>
        <div className={styles.intro}>
          <h2 id="industries-heading">Different needs.<br />Considered solutions.</h2>
          <p>
            Good design starts with understanding the business. Our current
            concepts explore these two industries, with room to work across others.
          </p>
        </div>
        <div className={styles.grid}>
          {industries.map((industry, index) => (
            <article className={styles.industry} key={industry.name}>
              <div className={styles.index}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>Industry focus</span>
              </div>
              <h3>{industry.name}</h3>
              <p>{industry.description}</p>
              <ul className={styles.focus} aria-label="Website features">
                {industry.focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a className={styles.example} href={`#${industry.project}`}>
                {industry.example}<Arrow />
              </a>
            </article>
          ))}
        </div>
        <div className={styles.other}>
          <p>Working in a different industry?</p>
          <a href="#contact">Let&apos;s talk about your business <Arrow diagonal /></a>
        </div>
      </div>
    </section>
  );
}
