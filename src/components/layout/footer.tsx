import Link from "next/link";
import Image from "next/image";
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
            <Image src="/brand/clever-fennec-wordmark.svg" alt="" width={247} height={32} unoptimized style={{ width: "100%", height: "auto" }} />
          </Link>
          <div className={styles.signatureMeta}>
            <span>Independent digital studio</span>
            <p>An independent studio by <a href="https://sanjeewa.dev" target="_blank" rel="noopener noreferrer">Sanjeewa <Arrow diagonal /></a></p>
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
