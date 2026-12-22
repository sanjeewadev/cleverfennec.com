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
        <div className={styles.label}><span>Independent digital studio</span><span className={styles.dot} aria-hidden="true" /></div>
        <div className={styles.main}>
          <p className={styles.statement}>Good ideas deserve<br />good company.</p>
          <div className={styles.contact}>
            <a href={contactHref}>{contactEmail}<Arrow diagonal /></a>
            <p>Based in Sri Lanka.<br />Working internationally.</p>
          </div>
        </div>
        <div className={styles.navigationRow}>
          <nav aria-label="Footer navigation" className={styles.navigation}>
            <ul>
              {site.navigation.map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
              <li><Link href={site.contact.href}>Contact</Link></li>
            </ul>
          </nav>
          <a className={styles.top} href="#top">Back to top <span><Arrow /></span></a>
        </div>
        <div className={styles.signature}>
          <Link href="/" className={styles.wordmark} aria-label={site.name + " — Home"}>
            <Image src="/brand/clever-fennec-studio-light.svg" alt="" width={363} height={104} unoptimized style={{ width: "100%", height: "auto" }} />
          </Link>
        </div>
        <div className={styles.bottom}>
          <small>© Clever Fennec Studio</small>
          <span>Independent by nature.</span>
        </div>
      </div>
    </footer>
  );
}
