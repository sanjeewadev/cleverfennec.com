import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { contactEmail, contactHref } from "@/lib/contact";
import { routes } from "@/lib/site";
import styles from "./contact.module.css";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className={styles.section} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.label}>
          <p className="eyebrow">05 / Start a conversation</p>
          <span>Project enquiries &amp; collaborations</span>
        </div>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h2 id="contact-heading">Let&apos;s talk about<br className={styles.break} /> your website.</h2>
            <p>
              Starting something new or improving an existing site? Tell us about
              your business, what you need and where you&apos;d like to get to.
            </p>
          </div>
          <div className={styles.enquiry}>
            <h3>A few details to get started</h3>
            <ul className={styles.details}>
              <li>Your business or organisation</li>
              <li>What you need help with</li>
              <li>When you&apos;d like to get started</li>
            </ul>
            <Link className={styles.button} href={routes.contact}>
              Prepare an enquiry <Arrow diagonal />
            </Link>
            <p className={styles.hint}>Share your project details and prepare an email.</p>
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
