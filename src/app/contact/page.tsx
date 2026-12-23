import Link from "next/link";
import { ProjectEnquiryForm } from "@/components/contact/project-enquiry-form";
import { Arrow } from "@/components/ui/arrow";
import { contactEmail, contactHref, enquiryHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./contact.module.css";
import { NextStepsMotion } from "./next-steps-motion";
import { ContactHeroMotion } from "./contact-hero-motion";

const description = "Tell Clever Fennec Studio about your business and website project. Get in touch about website design, development, improvements or ongoing website care.";

export const metadata = pageMetadata("Contact", description);

const nextSteps = [
  { label: "01 / Connect", title: "Get in touch.", text: "Share a little about your business, your ideas and what you'd like to achieve." },
  { label: "02 / Understand", title: "Let's talk.", text: "We'll explore your needs, ask the right questions and discuss what's possible." },
  { label: "03 / Move forward", title: "Find the right direction.", text: "Together, we'll establish a suitable approach, scope and next steps." },
] as const;

function StepIllustration({ index }: { index: number }) {
  return (
    <svg className={styles.stepIllustration} viewBox="0 0 120 95" fill="none" aria-hidden="true" focusable="false">
      {index === 0 ? <>
        <path d="M15 12H84Q87 12 87 15V58Q87 61 84 61H45L28 75V61H15Q12 61 12 58V15Q12 12 15 12Z" stroke="#aaa" strokeWidth="1.2" />
        <path d="M29 29H70M29 39H60" stroke="#aaa" strokeWidth="1.2" />
        <circle className={styles.stepAccent} cx="87" cy="61" r="12" fill="#ff6b24" />
      </> : index === 1 ? <>
        <circle cx="44" cy="45" r="31" stroke="#aaa" strokeWidth="1.2" />
        <circle cx="76" cy="45" r="31" stroke="#aaa" strokeWidth="1.2" />
        <path className={styles.stepAccent} d="M60 18.45A31 31 0 0 1 60 71.55A31 31 0 0 1 60 18.45Z" fill="#ff6b24" />
      </> : <>
        <path d="M15 77H45V55H69V33H100M84 17L100 33L84 49" stroke="#aaa" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="15" cy="77" r="5" fill="#aaa" />
        <circle className={styles.stepAccent} cx="100" cy="33" r="8" fill="#ff6b24" />
      </>}
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={styles.hero} aria-labelledby="contact-title">
        <ContactHeroMotion />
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
      </div>
      <section className={styles.next} aria-labelledby="next-title">
        <NextStepsMotion />
        <div className="container">
          <div className={styles.nextLabel}><p>02 / What happens next</p><span className={styles.dot} aria-hidden="true" /></div>
          <div className={styles.nextIntro}>
            <h2 id="next-title">Good things begin with a simple step.</h2>
            <p>No complicated processes. Just open conversations, thoughtful decisions and a clear way forward.</p>
          </div>
          <ol className={styles.steps}>
            {nextSteps.map((step, index) => (
              <li key={step.label}>
                <StepIllustration index={index} />
                <p className={styles.stepLabel}>{step.label}</p>
                <h3>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.nextFoot}><span>Clear communication.</span><span>Thoughtful collaboration.</span></div>
        </div>
      </section>
    </main>
  );
}
