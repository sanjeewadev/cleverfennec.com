import { Arrow } from "@/components/ui/arrow";
import { contactEmail, contactHref, enquiryHref } from "@/lib/contact";
import styles from "./contact.module.css";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className={styles.section} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.label}>
          <p className="eyebrow">06 / Start a conversation</p>
          <span>Project enquiries &amp; collaborations</span>
        </div>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h2 id="contact-heading">Let&apos;s talk about<br className={styles.break} /> your website.</h2>
            <p>
              Whether you&apos;re starting from scratch or improving what you already
              have, tell us what you&apos;re working on.
            </p>
          </div>
          <div className={styles.enquiry}>
            <h3>A few details to get started</h3>
            <ul className={styles.details}>
              <li>Your business or organisation</li>
              <li>What you need help with</li>
              <li>When you&apos;d like to get started</li>
            </ul>
            <a className={styles.button} href={enquiryHref}>
              Email the studio <Arrow diagonal />
            </a>
            <p className={styles.hint}>Opens a draft in your email app.</p>
            <div className={styles.address}>
              <span>Or email directly</span>
              <a href={contactHref}>{contactEmail}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
