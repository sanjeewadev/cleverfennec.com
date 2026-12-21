import Link from "next/link";
import { routes } from "@/lib/site";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.composition}>
        <div className={styles.artwork} aria-hidden="true">
          <div className={styles.form} />
        </div>

        <div className={styles.typography}>
          <h1 id="hero-heading" className={styles.heading}>
            <span className={styles.line}>Thoughtful</span>{" "}
            <span className={styles.line}>by design.</span>{" "}
            <span className={styles.line}>Clever by</span>{" "}
            <span className={styles.line}>nature.</span>
          </h1>
        </div>

        <div className={styles.intro}>
          <p className={styles.kicker}>Independent digital studio</p>
          <p className={styles.description}>
            We design, build and improve thoughtful websites for businesses —
            clear, responsive and shaped around what customers need to do next.
          </p>
          <div className={styles.actions}>
            <ButtonLink href={routes.contact}>Discuss your project</ButtonLink>
            <Link className={styles.workLink} href={routes.work}>
              View our work <Arrow />
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.detail}>
        <p>Build <span aria-hidden="true">/</span> Improve <span aria-hidden="true">/</span> Care</p>
        <p>Based in Sri Lanka <span aria-hidden="true">·</span> Working internationally</p>
      </div>
    </section>
  );
}
