import { ButtonLink } from "@/components/ui/button-link";
import styles from "./page.module.css";

// Temporary homepage copy and section targets for the foundation review.
// Chat 2–4 will replace this preview with the finished editorial homepage.
const sections = [
  {
    id: "work",
    title: "Selected work",
    description: "Design concepts and practical digital projects.",
  },
  {
    id: "services",
    title: "What we do",
    description: "Website design, development, improvements and ongoing care.",
  },
  {
    id: "industries",
    title: "Who we work with",
    description: "Independent businesses looking to improve their online presence.",
  },
  {
    id: "about",
    title: "The studio",
    description: "An independent approach to thoughtful digital work.",
  },
  {
    id: "contact",
    title: "Start a conversation",
    description: "Contact details will be added before the website launches.",
  },
] as const;

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="container">
      <section className={styles.intro} aria-labelledby="intro-heading">
        <div className={styles.kicker}>
          <span className="eyebrow">Independent digital studio</span>
          <span className={styles.note}>Homepage in development</span>
        </div>
        <div className={styles.editorial}>
          <h1 id="intro-heading">
            Good ideas.<br />Better digital<span className={styles.accent}>.</span>
          </h1>
          <div className={styles.introCopy}>
            <p>
              Thoughtful websites and practical digital experiences for
              businesses ready to move forward.
            </p>
            <ButtonLink href="/#services" variant="secondary">
              Explore our approach
            </ButtonLink>
          </div>
        </div>
      </section>
      <div className={styles.index}>
        <p className="eyebrow">Studio overview</p>
        {sections.map((section, index) => (
          <section
            className={styles.section}
            id={section.id}
            key={section.id}
            aria-labelledby={section.id + "-heading"}
          >
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 id={section.id + "-heading"}>{section.title}</h2>
            <p>{section.description}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
