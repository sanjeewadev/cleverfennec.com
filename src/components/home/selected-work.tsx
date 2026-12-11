import Image from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { selectedProjects } from "@/lib/home-content";
import styles from "./selected-work.module.css";

export function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} className={styles.section} aria-labelledby="work-heading">
      <div className={styles.sectionLabel}>
        <p className="eyebrow">01 / Selected work</p>
        <span>Studio portfolio</span>
      </div>
      <div className={styles.intro}>
        <h2 id="work-heading">Ideas made real<span className={styles.period}>.</span></h2>
        <p>
          Two independent website concepts for different kinds of businesses.
          A look at how we turn practical needs into digital experiences.
        </p>
      </div>
      <div className={styles.grid}>
        {selectedProjects.map((project, index) => (
          <article className={styles.project} id={project.id} tabIndex={-1} key={project.id}>
            <div className={`${styles.preview} ${styles[project.tone]}`}>
              <div className={styles.previewLabel}>
                <span>Concept {String(index + 1).padStart(2, "0")}</span>
                <span>Website design &amp; development</span>
              </div>
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={750}
                sizes="(max-width: 760px) 85vw, (max-width: 1440px) 40vw, 560px"
                className={styles.image}
              />
            </div>
            <div className={styles.projectBody}>
              <p className={styles.category}>{project.category}</p>
              <h3>{project.name}</h3>
              <p className={styles.description}>{project.description}</p>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
                aria-label={project.linkLabel + ": " + project.name + " (opens in a new tab)"}
              >
                {project.linkLabel}
                <span className={styles.arrow}><Arrow diagonal /></span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.note}>Self-initiated studio concepts, not commissioned client projects.</p>
    </section>
  );
}
