import { Arrow } from "@/components/ui/arrow";
import { contactEmail, enquiryHref } from "@/lib/contact";
import styles from "./contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className="container">
        <p className="eyebrow">06 / Start a conversation</p>
        <div className={styles.layout}>
          <h2 id="contact-heading">Have something<br />in mind?</h2>
          <div className={styles.copy}>
            <p>
              Tell us a little about your business, what you need and
              when you&apos;d like to get started. We&apos;ll take it from there.
            </p>
            <a className={styles.button} href={enquiryHref}>
              Email the studio <Arrow diagonal />
            </a>
            <p className={styles.address}>
              Or write directly to <a href={`mailto:${encodeURIComponent(contactEmail).replace("%40", "@")}`}>{contactEmail}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
