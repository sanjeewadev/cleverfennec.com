import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { site } from "@/lib/site";
import { contactEmail, contactHref } from "@/lib/contact";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.brand}>
            <Link href="/" className={styles.wordmark} aria-label={site.name + " — Home"}>
              <span>clever fennec<span className={styles.dot}>.</span></span>
              <span className={styles.studio}>STUDIO</span>
            </Link>
            <p>Independent digital studio.<br />Based in Sri Lanka, with a global outlook.</p>
          </div>
          <nav aria-label="Footer navigation" className={styles.navigation}>
            <p className="eyebrow">Explore</p>
            <ul>
              {site.navigation.map(({ label, href }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
              <li><a href={site.contact.href}>Contact</a></li>
            </ul>
          </nav>
          <div className={styles.contact}>
            <p className="eyebrow">Get in touch</p>
            <a href={contactHref}>{contactEmail}</a>
            <p>Project enquiries &amp; collaborations.</p>
          </div>
        </div>
        <div className={styles.bottom}>
          <small>© Clever Fennec Studio</small>
          <a className={styles.top} href="#top">Back to top <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}
