import { routes } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button-link";
import { services } from "@/lib/home-content";
import styles from "./services.module.css";

export function Services() {
  return (
    <section id="services" tabIndex={-1} className={styles.section} aria-labelledby="services-heading">
      <p className="eyebrow">02 / What we do</p>
      <div className={styles.intro}>
        <h2 id="services-heading">Websites, from<br className={styles.break} /> start to finish<span className={styles.period}>.</span></h2>
        <div className={styles.lead}>
          <p>
            A new site, a better existing one, or help keeping it up to date.
            We focus on the work that makes your website more useful.
          </p>
          <ButtonLink href={routes.services}>Explore services</ButtonLink>
        </div>
      </div>
      <div className={styles.services}>
        {services.map((service, index) => (
          <article className={styles.service} key={service.title}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{service.title}</h3>
            <p className={styles.description}>{service.description}</p>
            <ul className={styles.scope} aria-label="Service examples">
              {service.scope.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
