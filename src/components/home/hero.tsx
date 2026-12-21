import Image from "next/image";
import Link from "next/link";
import { routes, projectPath } from "@/lib/site";
import { getProject } from "@/lib/home-content";
import { projectDetails } from "@/lib/project-details";
import { Arrow } from "@/components/ui/arrow";
import styles from "./hero.module.css";

export function Hero() {
  const terrain = getProject("terrain-outdoor-co");
  const forma = getProject("forma-dental-studio");
  const mobile = projectDetails["terrain-outdoor-co"].journey.mobile;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.intro}>
        <p className={styles.kicker}>Independent digital studio</p>
        <h1 id="hero-heading" className={styles.heading}>
          <span>Thoughtful by design.</span>{" "}
          <span>Clever by nature.</span>
        </h1>
        <p className={styles.description}>
          We design, build and improve websites for businesses that value quality, clarity and purpose.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} href={routes.work}>Explore our work <Arrow /></Link>
          <Link className={styles.secondary} href={routes.contact}>Discuss your project <Arrow /></Link>
        </div>
      </div>
      <figure className={styles.showcase}>
        <div className={styles.stage}>
          <div className={styles.sculpture} aria-hidden="true" />
          <Link className={styles.backScreen} href={projectPath(forma.id)} aria-label="Explore Forma Dental Studio concept">
            <Image src={forma.image} alt={forma.imageAlt} fill sizes="(max-width: 600px) 35vw, 36vw" />
          </Link>
          <Link className={styles.desktop} href={projectPath(terrain.id)} aria-label="Explore Terrain Outdoor Co. concept">
            <div className={styles.browserBar} aria-hidden="true"><i/><i/><i/><span>Terrain Outdoor Co.</span></div>
            <div className={styles.screen}>
              <Image src={terrain.image} alt={terrain.imageAlt} fill sizes="(max-width: 600px) 72vw, 60vw" />
            </div>
          </Link>
          <Link className={styles.phone} href={projectPath(terrain.id)} aria-label="Explore Terrain responsive design">
            <Image src={mobile.src} alt={mobile.alt} fill sizes="(max-width: 600px) 19vw, 14vw" />
          </Link>
        </div>
        <figcaption className={styles.caption}><span>Selected work / Independent studio concepts</span><span>Desktop &amp; mobile experiences</span></figcaption>
      </figure>
      <div className={styles.detail}>
        <p>Build <span aria-hidden="true">/</span> Improve <span aria-hidden="true">/</span> Care</p>
        <p>Based in Sri Lanka <span aria-hidden="true">·</span> Working internationally</p>
      </div>
    </section>
  );
}
