import Link from "next/link";
import { routes } from "@/lib/site";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.content}>
        <p className={`eyebrow ${styles.kicker}`}>
          <span className={styles.marker} aria-hidden="true" />
          Independent digital studio
        </p>
        <h1 id="hero-heading" className={styles.heading}>
          <span>Websites built</span>
          <span>for your business<span className={styles.period}>.</span></span>
        </h1>
        <p className={styles.description}>
          We design, build and improve thoughtful websites for service businesses —
          clear, responsive and shaped around what customers need to do next.
        </p>
        <div className={styles.actions}>
          <ButtonLink href={routes.contact}>Start a project</ButtonLink>
          <Link className={styles.workLink} href={routes.work}>
            View our work <Arrow />
          </Link>
        </div>
      </div>

      <div className={styles.artwork} aria-hidden="true">
        <div className={styles.artHeader}>
          <span>Clever Fennec Studio</span>
          <span>CF / 01</span>
        </div>
        <div className={styles.emblem}>
          <div className={styles.orbit} />
          <div className={styles.mark} />
        </div>
        <div className={styles.artFooter}>
          <span>Clever by nature.</span>
          <span className={styles.artIndex}>Independent<br />by design.</span>
        </div>
      </div>

      <div className={styles.detail}>
        <p>Build <span aria-hidden="true">/</span> Improve <span aria-hidden="true">/</span> Care</p>
        <p>Based in Sri Lanka <span aria-hidden="true">·</span> Working internationally</p>
      </div>
    </section>
  );
}
