import { ButtonLink } from "@/components/ui/button-link";
import { services } from "@/lib/home-content";
import styles from "./services.module.css";

export function Services() {
  return (
    <section id="services" tabIndex={-1} className={styles.section} aria-labelledby="services-heading">
      <p className="eyebrow">02 / What we do</p>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 id="services-heading">Good websites.<br />Built to last.</h2>
          <p>
            Whether you need a new website or a better version of what you
            already have, we focus on the work that makes it more useful.
          </p>
          <ButtonLink href="#contact">Discuss your website</ButtonLink>
        </div>
        <div className={styles.services}>
          {services.map((service, index) => (
            <article className={styles.service} key={service.title}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className={styles.scope} aria-label="Service examples">
                  {service.scope.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
