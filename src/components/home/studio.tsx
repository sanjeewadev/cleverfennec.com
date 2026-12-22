import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/site";
import { Arrow } from "@/components/ui/arrow";
import styles from "./studio.module.css";

export function Studio() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className={styles.section}
      aria-labelledby="studio-heading">
      <div className="container">
        <div className={styles.label}>
          <p>03 / Behind the studio</p>
          <span className={styles.dot} aria-hidden="true" />
        </div>
        <div className={styles.layout}>
          <div className={styles.statement}>
            <h2 id="studio-heading">
              Independent by nature.<span>Intentional by design.</span>
            </h2>
            <div className={styles.copy}>
              <p>
                We are an independent, founder-led digital and technology studio
                bringing design, technology and intelligent thinking together.
              </p>
              <p>
                Our approach is simple: understand the problem, challenge the
                unnecessary and create solutions with purpose.
              </p>
            </div>
            <Link className={styles.studioLink} href={routes.about}>
              Meet the studio <Arrow diagonal />
            </Link>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.frame}>
              <Image
                src="/images/founder/sanjeewa-vipula-kumara-new.webp"
                alt="Sanjeewa Vipula Kumara, founder of Clever Fennec Studio"
                fill
                sizes="(max-width: 760px) 85vw, 32vw"
                className={styles.image}
              />
            </div>
            <figcaption>
              <strong>Sanjeewa Vipula Kumara</strong>
              <span>Founder &amp; developer / Clever Fennec Studio</span>
            </figcaption>
          </figure>
        </div>
        <div className={styles.footer}>
          <span>Based in Sri Lanka.</span>
          <span>Working internationally.</span>
        </div>
      </div>
    </section>
  );
}
