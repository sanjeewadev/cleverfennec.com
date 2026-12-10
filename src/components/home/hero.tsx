import Image from "next/image";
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
          <span>Better websites.</span>
          <span>Smarter business<span className={styles.period}>.</span></span>
        </h1>
        <p className={styles.description}>
          We design, build and care for websites that help businesses
          show up well online. Thoughtfully made, with room to grow.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="#contact">Start a project</ButtonLink>
          <ButtonLink href="#work" variant="secondary">
            Explore our work
          </ButtonLink>
        </div>
      </div>

      <figure className={styles.artwork}>
        <div className={styles.imageFrame}>
          <Image
            src="/images/fennec-study-01.webp"
            alt="An orange sculptural fennec fox with oversized pointed ears, against a warm ivory backdrop."
            width={1122}
            height={1402}
            sizes="(max-width: 699px) min(480px, calc(100vw - 2.5rem)), (max-width: 900px) 42vw, (max-width: 1440px) 38vw, 540px"
            loading="eager"
            fetchPriority="high"
            className={styles.image}
          />
        </div>
        <figcaption className={styles.caption}>
          <span>Fennec study</span>
          <span>Studio concept / 01</span>
        </figcaption>
      </figure>
    </section>
  );
}
