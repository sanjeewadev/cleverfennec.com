import Link from "next/link";
import Image from "next/image";
import { routes } from "@/lib/site";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <p className={`eyebrow ${styles.kicker}`}>Independent digital studio</p>

      <div className={styles.composition}>
        <div className={styles.artwork} aria-hidden="true">
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet="/images/hero/editorial-ribbons-small.webp"
            />
            <Image
              src="/images/hero/editorial-ribbons.webp"
              alt=""
              width={1920}
              height={640}
              unoptimized
              loading="eager"
              className={styles.ribbon}
            />
          </picture>
        </div>

        <div className={styles.typography}>
          <div className={styles.corner} aria-hidden="true">
            <span className={styles.quarter} />
            <span className={styles.hatching} />
          </div>

          <h1 id="hero-heading" className={styles.heading}>
            <span className={styles.line}>Thoughtful</span>{" "}
            <span className={styles.line}>
              by design<span className={styles.period}>.</span>
            </span>{" "}
            <span className={`${styles.line} ${styles.inset} ${styles.muted}`}>
              Clever by
            </span>{" "}
            <span className={`${styles.line} ${styles.inset}`}>
              nature<span className={styles.period}>.</span>
            </span>
          </h1>
          <div className={styles.motif} aria-hidden="true">
            <span className={styles.sparkCircle}>
              <span className={styles.spark}>✦</span>
            </span>
            <span className={styles.stripes} />
          </div>
        </div>

        <div className={styles.intro}>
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
