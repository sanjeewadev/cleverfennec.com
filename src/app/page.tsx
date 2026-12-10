import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Services } from "@/components/home/services";
import styles from "./page.module.css";

// Temporary section targets for the homepage under development.
// Chat 4 will replace these with the remaining homepage sections.
const sections = [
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
      <SelectedWork />
      <Services />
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
              {String(index + 3).padStart(2, "0")}
            </span>
            <h2 id={section.id + "-heading"}>{section.title}</h2>
            <p>{section.description}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
