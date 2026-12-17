import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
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
              <BrandLogo />
            </Link>
            <p>Independent digital &amp; technology studio, currently focused on thoughtful website work.</p>
          </div>
          <nav aria-label="Footer navigation" className={styles.navigation}>
            <p className="eyebrow">Explore</p>
            <ul>
              {site.navigation.map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
              <li><a href={site.process.href}>{site.process.label}</a></li>
              <li><Link href={site.contact.href}>Contact</Link></li>
            </ul>
          </nav>
          <div className={styles.contact}>
            <p className="eyebrow">Get in touch</p>
            <a href={contactHref}>{contactEmail}</a>
            <p>Based in Sri Lanka.<br />Working internationally.</p>
          </div>
        </div>
        <div className={styles.bottom}>
          <small>© Clever Fennec Studio</small>
          <a className={styles.top} href="#top">Back to top <span><Arrow /></span></a>
        </div>
      </div>
    </footer>
  );
}
