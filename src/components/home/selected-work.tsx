import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { selectedProjects } from "@/lib/home-content";
import { projectPath, routes } from "@/lib/site";
import styles from "./selected-work.module.css";

export function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} className={styles.section} aria-labelledby="work-heading">
      <p className={styles.eyebrow}>02 / Selected work</p>
      <div className={styles.intro}>
        <h2 id="work-heading">Ideas made real.<span>Designed with purpose.</span></h2>
        <p>A selection of independent projects exploring thoughtful design, technology and meaningful digital experiences.</p>
      </div>
      <div className={styles.gallery}>
        {selectedProjects.map((project, index) => (
          <article key={project.id} id={project.id} tabIndex={-1} className={styles.project}>
            <Link href={projectPath(project.id)} className={styles.projectLink} aria-label={`View project: ${project.name} — independent concept`}>
              <div className={`${styles.preview} ${styles[project.tone]}`}>
                <Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 760px) 90vw, (max-width: 1440px) 42vw, 600px" className={styles.image} />
              </div>
              <div className={styles.details}>
                <div>
                  <h3>{project.name}</h3>
                  <p>Website Design &amp; Development</p>
                </div>
                <span className={styles.arrow}><Arrow diagonal /></span>
              </div>
              <p className={styles.caption}>{String(index + 1).padStart(2, "0")} / {project.kind}</p>
            </Link>
          </article>
        ))}
      </div>
      <div className={styles.footer}>
        <Link href={routes.work} className={styles.cta}>Explore all projects <Arrow diagonal /></Link>
      </div>
    </section>
  );
}
