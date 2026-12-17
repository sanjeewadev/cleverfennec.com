import Link from "next/link";
import { PageShell } from "@/components/pages/page-shell";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { approach, selectedProjects, services } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceDetails, serviceQuestions } from "@/lib/service-details";
import { projectPath, routes } from "@/lib/site";
import styles from "./services.module.css";

const description = "Website design and development, focused redesigns and ongoing website care. Start where your business is now and choose the support it needs next.";

export const metadata = pageMetadata("Services", description);

const number = (index: number) => String(index + 1).padStart(2, "0");
const serviceLabels = ["Build", "Improve", "Care"] as const;

export default function ServicesPage() {
  return (
    <PageShell
      label="Services"
      title="Websites, from start to finish"
      description={description}
      introActions={<ButtonLink href={routes.contact}>Discuss your project</ButtonLink>}
    >
      <nav className={styles.pathways} aria-labelledby="pathways-heading">
        <div className={styles.pathwayHeader}>
          <h2 id="pathways-heading">Where are you starting?</h2>
          <p>Build, improve or care for your website.</p>
        </div>
        <ul className={styles.pathwayList}>
          {services.map((service, index) => {
            const detail = serviceDetails[service.id];
            return (
              <li key={service.id}>
                <a className={styles.pathway} href={`#${service.id}`}>
                  <span className={styles.pathwayIndex} aria-hidden="true">{number(index)} / {serviceLabels[index]}</span>
                  <span className={styles.pathwayTitle}>{detail.short}</span>
                  <span className={styles.pathwayDescription}>{detail.situation}</span>
                  <span className={styles.pathwayAction}>Explore service <span aria-hidden="true">↓</span></span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.serviceList}>
        {services.map((service, index) => {
          const detail = serviceDetails[service.id];
          return (
            <section key={service.id} id={service.id} tabIndex={-1} className={styles.service} aria-labelledby={`${service.id}-heading`}>
              <div className={styles.serviceHeader}>
                <div>
                  <p className={styles.serviceIndex}><span aria-hidden="true">{number(index)}</span> / {serviceLabels[index]}</p>
                  <h2 id={`${service.id}-heading`}>{service.title}<span className={styles.period}>.</span></h2>
                </div>
                <div className={styles.fit}>
                  <p className="eyebrow">Best suited to</p>
                  <p>{detail.fit}</p>
                </div>
              </div>
              <div className={styles.serviceBody}>
                <div className={styles.introduction}>
                  <p>{detail.introduction}</p>
                  <div className={styles.result}>
                    <span className="eyebrow">The aim</span>
                    <p>{detail.result}</p>
                  </div>
                </div>
                <div className={styles.deliverables}>
                  <h3 className="eyebrow">What we can include</h3>
                  <ul>
                    {detail.deliverables.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}</strong>
                        <p>{item.description}</p>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.scopeNote}>The exact scope is agreed before work begins.</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <aside className={styles.workBand} aria-labelledby="services-work">
        <div className={styles.workBandIntro}>
          <p className="eyebrow">In practice / Studio concepts</p>
          <h2 id="services-work">See the thinking behind the work.</h2>
          <p>Two independent concepts show how the same process adapts to different businesses, content and customer journeys.</p>
        </div>
        <div className={styles.workProjects}>
          {selectedProjects.map((project, index) => (
            <Link key={project.id} href={projectPath(project.id)} className={styles.workProject}>
              <span className={styles.workProjectIndex}>{number(index)} / Independent concept</span>
              <strong>{project.name}</strong>
              <span>{project.category}</span>
              <span className={styles.workProjectArrow} aria-hidden="true"><Arrow /></span>
            </Link>
          ))}
        </div>
        <div className={styles.workBandAction}>
          <ButtonLink href={routes.work} variant="secondary">Explore all work</ButtonLink>
        </div>
      </aside>

      <section className={styles.process} aria-labelledby="services-process">
        <p className="eyebrow">How projects work</p>
        <div className={styles.sectionIntro}>
          <h2 id="services-process">A clear path forward<span className={styles.period}>.</span></h2>
          <p>We agree on the work, scope and timeline before we begin. You work directly with the person designing and building your website.</p>
        </div>
        <ol className={styles.steps}>
          {approach.map((step, index) => (
            <li key={step.title}>
              <span className={styles.stepNumber} aria-hidden="true">{number(index)}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.faq} aria-labelledby="services-faq">
        <div className={styles.faqIntro}>
          <p className="eyebrow">Before we start</p>
          <h2 id="services-faq">Good questions<span className={styles.period}>.</span></h2>
          <p>Practical answers to some of the things worth knowing before a project begins.</p>
        </div>
        <div className={styles.questions}>
          {serviceQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<span className={styles.disclosure} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.enquiry} aria-labelledby="services-contact">
        <div className={styles.enquiryTop}>
          <p className="eyebrow">Start a conversation</p>
          <span>Independent by design.</span>
        </div>
        <div className={styles.enquiryBody}>
          <h2 id="services-contact">Not sure where to start?</h2>
          <div>
            <p>Tell us about your business, what you want the website to do and where things stand today. We can work out the right next step together.</p>
            <Link className={styles.enquiryButton} href={routes.contact}>Discuss your project <Arrow diagonal /></Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
