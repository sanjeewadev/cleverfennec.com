import Image from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { selectedProjects } from "@/lib/home-content";
import styles from "./selected-work.module.css";

export function SelectedWork() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.sectionLabel}>
        <p className="eyebrow">01 / Selected work</p>
        <span>Independent concepts</span>
      </div>
      <div className={styles.intro}>
        <h2 id="work-heading">Different businesses.<br />Different websites.</h2>
        <p>
          A selection of self-initiated website concepts, exploring how design
          and development can respond to different business needs.
        </p>
      </div>
      <div className={styles.grid}>
        {selectedProjects.map((project) => (
          <article className={styles.project} id={project.id} key={project.id}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.projectLink}
              aria-label={project.linkLabel + ": " + project.name + " (opens in a new tab)"}
            >
              <div className={`${styles.preview} ${styles[project.tone]}`}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={750}
                  sizes="(max-width: 760px) 90vw, (max-width: 1440px) 43vw, 610px"
                  className={styles.image}
                />
              </div>
              <div className={styles.meta}>
                <p className="eyebrow">{project.category}</p>
                <span>Website concept</span>
              </div>
              <div className={styles.projectHeading}>
                <h3>{project.name}</h3>
                <span className={styles.arrow}><Arrow diagonal /></span>
              </div>
              <p className={styles.description}>{project.description}</p>
              <span className={styles.linkLabel}>
                {project.linkLabel}
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
