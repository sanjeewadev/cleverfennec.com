import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { contactEmail, contactHref } from "@/lib/contact";
import { routes } from "@/lib/site";
import styles from "./contact.module.css";
import { ContactMotion } from "./contact-motion";

export function Contact() {
  return () => {
      reset();
      section.style.removeProperty("--light-x");
      section.style.removeProperty("--light-y");
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      section.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return (
    <section id="contact" tabIndex={-1} className={styles.section} aria-labelledby="contact-heading">
      <ContactMotion />
      <div className="container">
        <div className={styles.label}>
          <p>05 / Let&apos;s connect</p>
          <Arrow diagonal />
        </div>
        <div className={styles.intro}>
          <h2 id="contact-heading">Good things start<span>with a conversation.</span></h2>
          <p>Have an idea, a challenge or something you want to improve? Let&apos;s explore what&apos;s possible.</p>
          <Link className={styles.button} href={routes.contact}>Let&apos;s talk <Arrow diagonal /></Link>
          <a className={styles.email} href={contactHref}>{contactEmail}</a>
        </div>
        <div className={styles.footer}>
          <span>Open to new projects.</span>
          <span>Working internationally.</span>
        </div>
      </div>
    </section>
  );
}
