import Link from "next/link";
import { ProjectEnquiryForm } from "@/components/contact/project-enquiry-form";
import { Arrow } from "@/components/ui/arrow";
import { contactEmail, contactHref, enquiryHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./contact.module.css";

const description = "Tell Clever Fennec Studio about your business and website project. Get in touch about website design, development, improvements or ongoing website care.";

export const metadata = pageMetadata("Contact", description);

const nextSteps = [
  { title: "Tell us what you need.", text: "Share a little about your business, your current website and what you hope to achieve." },
  { title: "Have a conversation.", text: "We'll discuss your needs, ask a few questions and see if the project is a good fit." },
  { title: "Agree on a plan.", text: "If we move forward, we'll work out scope, timing and costs before starting." },
] as const;

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={styles.hero} aria-labelledby="contact-title">
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol>
              <li><Link href={routes.home}>Home</Link><span aria-hidden="true">/</span></li>
              <li aria-current="page"><span className={styles.dot} aria-hidden="true" />Contact</li>
            </ol>
          </nav>
          <div className={styles.heroIntro}>
            <p className={styles.heroKicker}>Good things start with a conversation</p>
            <h1 id="contact-title">Let&apos;s make something <span>meaningful together.</span></h1>
            <p className={styles.heroDescription}>Have a project in mind or simply exploring what&apos;s possible? We&apos;d love to hear from you.</p>
            <a href="#project-enquiry" className={styles.heroArrow} aria-label="Go to project enquiry">
              <span className={styles.arrowDot} aria-hidden="true" />
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M12 4v15m-6-6 6 6 6-6" />
              </svg>
            </a>
          </div>
          <div className={styles.heroFoot}>
            <span>Open to new ideas.</span>
            <span>Based in Sri Lanka / Working internationally.</span>
          </div>
        </div>
      </header>
      <div className={`container ${styles.content}`}>
        <section id="project-enquiry" tabIndex={-1} className={styles.enquiry} aria-labelledby="project-brief-title">
          <div className={styles.enquiryLabel}><p className="eyebrow">01 / Start a conversation</p><span className={styles.dot} aria-hidden="true" /></div>
          <div className={styles.enquiryGrid}>
            <div className={styles.enquiryIntro}>
              <h2 id="project-brief-title">Tell us about <span>your next idea.</span></h2>
              <p>Big ideas or small beginnings, we&apos;d love to understand what you have in mind.</p>
              <div className={styles.contactDetail}><p className="eyebrow">Prefer email?</p><a className={styles.directEmail} href={contactHref}>{contactEmail}<Arrow diagonal /></a></div>
              <div className={styles.contactDetail}><p className="eyebrow">Your point of contact</p><strong>Sanjeewa Vipula Kumara</strong><p>Founder &amp; Developer</p></div>
              <div className={styles.contactDetail}><p className="eyebrow">Location</p><p>Based in Sri Lanka.<br />Working internationally.</p></div>
            </div>
            <ProjectEnquiryForm email={contactEmail} contactHref={contactHref} fallbackHref={enquiryHref} />
          </div>
        </section>
        <div>
            <section className={styles.next} aria-labelledby="next-title">
              <p className="eyebrow">03 / What happens next</p>
              <h2 id="next-title">A clear next step, if it fits.</h2>
              <ol>
                {nextSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                    <div><h3>{step.title}</h3><p>{step.text}</p></div>
                  </li>
                ))}
              </ol>
            </section>

        </div>

        <section className={styles.explore} aria-labelledby="explore-title">
          <div><p className="eyebrow">Before we get started</p><h2 id="explore-title">Still exploring your options?</h2><p>Get a feel for our work and the types of projects we can help with.</p></div>
          <div className={styles.links}>
            <Link href={routes.work}>Explore selected work <Arrow /></Link>
            <Link href={routes.services}>View our services <Arrow /></Link>
          </div>
        </section>
      </div>
    </main>
  );
}
