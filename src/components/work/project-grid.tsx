import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { selectedProjects } from "@/lib/home-content";
import { projectPath } from "@/lib/site";
import styles from "./project-grid.module.css";

export function ProjectGrid({
  headingLevel: Heading = "h2",
  eager = false,
}: {
  headingLevel?: "h2" | "h3";
  eager?: boolean;
}) {
  return (
    <>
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
                loading={eager ? "eager" : "lazy"}
                width={1200}
                height={750}
                sizes="(max-width: 760px) 85vw, (max-width: 1440px) 40vw, 560px"
                className={styles.image}
              />
            </div>
            <div className={styles.projectBody}>
              <p className={styles.category}>{project.category}</p>
              <Heading>{project.name}</Heading>
              <p className={styles.description}>{project.description}</p>
              <Link
                href={projectPath(project.id)}
                className={styles.projectLink}
                aria-label={"View project: " + project.name}
              >
                View project
                <span className={styles.arrow}><Arrow diagonal /></span>
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.note}>Self-initiated studio concepts, not commissioned client projects.</p>
    </>
  );
}
