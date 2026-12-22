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
        <div className={styles.label}><span>Independent by nature.</span><span className={styles.dot} aria-hidden="true" /></div>
        <div className={styles.main}>
          <div className={styles.brand}>
            <p className={styles.statement}>Thoughtful work.<br />Meaningful connections.</p>
            <p>Independent digital &amp; technology studio.</p>
          </div>
          <nav aria-label="Footer navigation" className={styles.navigation}>
            <p className="eyebrow">Explore</p>
            <ul>
              {site.navigation.map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
              <li><Link href={site.contact.href}>Contact</Link></li>
            </ul>
          </nav>
          <div className={styles.contact}>
            <p className="eyebrow">Say hello</p>
            <a href={contactHref}>{contactEmail}<Arrow diagonal /></a>
            <p>Based in Sri Lanka.<br />Working internationally.</p>
          </div>
        </div>
        <div className={styles.signature}>
          <Link href="/" className={styles.wordmark} aria-label={site.name + " — Home"}>
            <BrandLogo />
          </Link>
        </div>
        <div className={styles.bottom}>
          <small>© Clever Fennec Studio</small>
          <a className={styles.top} href="#top">Back to top <span><Arrow /></span></a>
        </div>
      </div>
    </footer>
  );
}
