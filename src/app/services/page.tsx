import { PageCallout, PageShell } from "@/components/pages/page-shell";
import styles from "@/components/pages/page-content.module.css";
import { services } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Website design and development, improvements to existing websites, and ongoing website care for businesses.";

export const metadata = pageMetadata("Services", description);

export default function ServicesPage() {
  return (
    <PageShell label="Services" title="Websites, from start to finish" description={description}>
      <div className={styles.rows}>
        {services.map((service, index) => (
          <section className={styles.row} key={service.title}>
            <div className={styles.stack}>
              <p className="eyebrow">Service / {String(index + 1).padStart(2, "0")}</p>
              <h2>{service.title}</h2>
            </div>
            <div className={styles.stack}>
              <p>{service.description}</p>
              <ul className={styles.list}>{service.scope.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>
      <PageCallout />
    </PageShell>
  );
}
