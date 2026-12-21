import styles from "./approach.module.css";

const stages = [
  { title: "Discover", description: "Understand your business, goals and challenges.", icon: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></> },
  { title: "Define", description: "Shape the right strategy, scope, cost and timeline.", icon: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></> },
  { title: "Create", description: "Design, develop and refine the solution together.", icon: <><path d="m4 20 4-1 12-12-3-3L5 16l-1 4ZM14 7l3 3"/></> },
  { title: "Deliver", description: "Test, launch and hand over with confidence.", icon: <><path d="M5 19 19 5M8 5h11v11"/></> },
];

export function Approach() {
  return (
    <section id="process" tabIndex={-1} className={styles.section} aria-labelledby="approach-heading">
      <p className={styles.eyebrow}>04 / How we work</p>
      <div className={styles.intro}>
        <h2 id="approach-heading">Clear thinking.<span>Considered execution.</span></h2>
        <p>From the first conversation to the final delivery, we keep the process clear, collaborative and focused on what matters to your business.</p>
      </div>
      <ol className={styles.steps}>
        {stages.map((stage, index) => (
          <li className={styles.step} key={stage.title}>
            <span className={styles.dot} aria-hidden="true"/>
            <div className={styles.content}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{stage.icon}</svg>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.footer}>
        <span>Clarity at every step.</span>
        <span>Purpose in every decision.</span>
      </div>
    </section>
  );
}
