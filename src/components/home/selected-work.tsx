import { ProjectGrid } from "@/components/work/project-grid";
import styles from "./selected-work.module.css";

export function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} className={styles.section} aria-labelledby="work-heading">
      <div className={styles.sectionLabel}>
        <p className="eyebrow">01 / Selected work</p>
        <span>Independent studio concepts</span>
      </div>
      <div className={styles.intro}>
        <h2 id="work-heading">Ideas made real<span className={styles.period}>.</span></h2>
        <p>
          Two self-initiated website concepts showing how we approach different
          businesses, content needs and customer journeys.
        </p>
      </div>
      <ProjectGrid headingLevel="h3" />
    </section>
  );
}
