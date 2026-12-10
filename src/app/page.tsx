import { Hero } from "@/components/home/hero";
import styles from "./page.module.css";

// Temporary section targets for the homepage under development.
// Chat 3–4 will replace these with the remaining homepage sections.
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
      <Hero />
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
