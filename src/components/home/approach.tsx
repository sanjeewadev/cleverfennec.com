import { approach } from "@/lib/home-content";
import styles from "./approach.module.css";

export function Approach() {
  return (
    <section id="process" tabIndex={-1} className={styles.section} aria-labelledby="approach-heading">
      <p className="eyebrow">05 / How we work</p>
      <div className={styles.intro}>
        <h2 id="approach-heading">A clear path from<br className={styles.break} /> idea to launch<span className={styles.period}>.</span></h2>
        <p>
          Scope, cost and timing are agreed before work begins. You&apos;ll know what
          we&apos;re working on, what comes next and where your input is needed.
        </p>
      </div>
      <ol className={styles.steps}>
        {approach.map((step, index) => (
          <li className={styles.step} key={step.title}>
            <div className={styles.stepLabel}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.line} aria-hidden="true" />
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
