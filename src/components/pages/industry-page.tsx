import Image from "next/image";
import Link from "next/link";
import { PageShell } from "./page-shell";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { getProject, type Industry } from "@/lib/home-content";
import { industryLandings } from "@/lib/industry-landing";
import { routes } from "@/lib/site";
import styles from "./industry-page.module.css";

export function IndustryPage({ industry }: { industry: Industry }) {
  const project = getProject(industry.project);
  const landing = industryLandings[industry.slug];

  return (
    <PageShell
      label={industry.name}
      title={landing.headline}
      description={landing.introduction}
      parents={[{ label: "Industries", href: routes.industries }]}
      introActions={<ButtonLink href={routes.contact}>Discuss your project</ButtonLink>}
    >
      <section className={styles.audience} aria-labelledby="industry-audience">
        <p id="industry-audience" className="eyebrow">Relevant businesses</p>
        <ul>{landing.audience.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className={`${styles.concept} ${styles[project.tone]}`} aria-labelledby="industry-example">
        <div className={styles.conceptCopy}>
          <p className="eyebrow">Independent concept / Example</p>
          <h2 id="industry-example">{landing.exampleHeading}</h2>
          <p>{landing.exampleText}</p>
          <a
            className={styles.textLink}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View live demo: ${project.name} (opens in a new tab)`}
          >
            View live demo <Arrow diagonal />
          </a>
        </div>

        <figure className={styles.conceptFigure}>
          <div className={styles.previewFrame}>
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={750}
              sizes="(max-width: 850px) 85vw, (max-width: 1440px) 52vw, 730px"
              className={styles.preview}
            />
          </div>
          <figcaption>
            <strong>{project.name}</strong>
            <span>Independent concept · Not client work</span>
          </figcaption>
        </figure>
      </section>

      <section className={styles.features} aria-labelledby="industry-features">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Website priorities</p>
            <h2 id="industry-features">{landing.featureHeading}</h2>
          </div>
          <p>{landing.featureIntro}</p>
        </div>

        <ol className={styles.featureList}>
          {landing.features.map((feature, index) => (
            <li key={feature.title}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className={styles.examples}>{feature.examples}</span>
            </li>
          ))}
        </ol>

        <p className={styles.scope}>
          The right mix depends on your business, content, existing systems and agreed project scope.
        </p>
      </section>

      <section className={styles.journey} aria-labelledby="industry-journey">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">How visitors move</p>
            <h2 id="industry-journey">{landing.journeyHeading}</h2>
          </div>
          <p>{landing.journeyIntro}</p>
        </div>

        <ol className={styles.journeyList}>
          {landing.journey.map((step, index) => (
            <li key={step.title}>
              <div className={styles.journeyNumber}>
                <span>0{index + 1}</span>
                {index < landing.journey.length - 1 && <Arrow />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.startingPoint} aria-labelledby="industry-start">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">The right starting point</p>
            <h2 id="industry-start">Start where you are.</h2>
          </div>
          <Link className={styles.textLink} href={routes.services}>Explore all services <Arrow /></Link>
        </div>

        <div className={styles.pathways}>
          <article>
            <p className="eyebrow">01 / Build</p>
            <h3>Build something new.</h3>
            <p>{landing.newSite}</p>
          </article>
          <article>
            <p className="eyebrow">02 / Improve</p>
            <h3>Make the current site work better.</h3>
            <p>{landing.redesign}</p>
          </article>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="industry-questions">
        <div>
          <p className="eyebrow">Before we get started</p>
          <h2 id="industry-questions">A few practical questions.</h2>
        </div>
        <div className={styles.questions}>
          {landing.questions.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span className={styles.disclosure} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.enquiry} aria-labelledby="industry-contact">
        <div className={styles.enquiryTop}>
          <p className="eyebrow">Start a conversation</p>
          <span>{industry.name}</span>
        </div>
        <div className={styles.enquiryBody}>
          <h2 id="industry-contact">{landing.contactHeading}</h2>
          <div>
            <p>{landing.contactText}</p>
            <Link href={routes.contact} className={styles.enquiryButton}>
              Discuss your project <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.back}>
        <Link className={styles.textLink} href={routes.industries}>
          Back to all industries <Arrow />
        </Link>
      </div>
    </PageShell>
  );
}
