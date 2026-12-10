import { approach } from "@/lib/home-content";
import styles from "./approach.module.css";

export function Approach() {
  return (
    <section className={styles.section} aria-labelledby="approach-heading">
      <p className="eyebrow">05 / How we work</p>
      <div className={styles.intro}>
        <h2 id="approach-heading">A clear path from idea to launch.</h2>
        <p>
          A straightforward process, with scope, costs and timelines agreed
          before work begins. You know where things stand at every stage.
        </p>
      </div>
      <ol className={styles.steps}>
        {approach.map((step, index) => (
          <li className={styles.step} key={step.title}>
            <span aria-hidden="true" className={styles.number}>
              0{index + 1}
            </span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
