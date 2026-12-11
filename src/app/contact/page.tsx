import { PageShell } from "@/components/pages/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import styles from "@/components/pages/page-content.module.css";
import { contactEmail, contactHref, enquiryHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Get in touch with Clever Fennec Studio about a new website, an existing website improvement or ongoing website care.";

export const metadata = pageMetadata("Contact", description);

export default function ContactPage() {
  return (
    <PageShell label="Contact" title="Let's talk about your website" description={description}>
      <div className={styles.grid}>
        <section className={styles.panel}>
          <h2>A few details to get started</h2>
          <ul className={styles.list}>
            <li>Your business or organisation</li>
            <li>What you need help with</li>
            <li>When you&apos;d like to get started</li>
          </ul>
          <ButtonLink href={enquiryHref}>Email the studio</ButtonLink>
          <p>Opens a draft in your email app.</p>
        </section>
        <section className={styles.section}>
          <h2>Get in touch directly</h2>
          <a className={styles.textLink} href={contactHref}>{contactEmail}</a>
          <p>Based in Sri Lanka. Working internationally.</p>
        </section>
      </div>
    </PageShell>
  );
}
