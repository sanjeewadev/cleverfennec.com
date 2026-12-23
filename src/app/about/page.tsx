import Image from "next/image";
import Link from "next/link";
import { AboutHero } from "./about-hero";
import { FounderMotion } from "./founder-motion";
import { BeliefsMotion } from "./beliefs-motion";
import { AboutContactMotion } from "./about-contact-motion";
import { CollaborationVisual } from "./collaboration-visual";
import { Arrow } from "@/components/ui/arrow";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./about.module.css";

const description =
  "Meet Clever Fennec Studio, an independent, founder-led digital studio in Sri Lanka. Thoughtful website work, direct collaboration and a practical approach.";

const founderPortfolioUrl = "https://sanjeewa.dev";
const founderPortraitUrl = "/images/founder/sanjeewa-vipula-kumara-new.webp";

export const metadata = pageMetadata("About the Studio", description);

const principles = [
  {
    title: "Understand first.",
    description:
      "Every meaningful solution starts with understanding the business behind it.",
    illustration: "understand",
  },
  {
    title: "Make it meaningful.",
    description:
      "Design and technology should work together to create genuine value.",
    illustration: "meaning",
  },
  {
    title: "Think further.",
    description: "Build with care today, while considering what comes next.",
    illustration: "future",
  },
] as const;

function BeliefIllustration({
  kind,
}: {
  kind: (typeof principles)[number]["illustration"];
}) {
  return (
    <svg
      className={styles.beliefIllustration}
      viewBox="0 0 140 112"
      fill="none"
      aria-hidden="true"
      focusable="false">
      {kind === "understand" && (
        <>
          <circle cx="70" cy="56" r="45" stroke="currentColor" />
          <circle cx="70" cy="56" r="31" stroke="currentColor" />
          <circle cx="70" cy="56" r="17" stroke="currentColor" />
          <circle
            className={styles.beliefAccent}
            cx="70"
            cy="56"
            r="7"
            fill="var(--color-orange)"
          />
        </>
      )}
      {kind === "meaning" && (
        <>
          <rect x="20" y="14" width="64" height="64" stroke="currentColor" />
          <rect x="56" y="34" width="64" height="64" stroke="currentColor" />
          <rect
            className={styles.beliefAccent}
            x="56"
            y="34"
            width="28"
            height="44"
            fill="var(--color-orange)"
          />
        </>
      )}
      {kind === "future" && (
        <>
          <path d="M20 18V94H122" stroke="currentColor" />
          <path
            d="M32 80L61 59L81 68L112 25M95 25H112V42"
            stroke="currentColor"
            strokeLinejoin="round"
          />
          <circle
            className={styles.beliefAccent}
            cx="112"
            cy="25"
            r="5"
            fill="var(--color-orange)"
          />
        </>
      )}
    </svg>
  );
}

const expectations = [
  {
    title: "Direct collaboration.",
    description:
      "Work directly with the founder, with fewer layers between your ideas and the finished solution.",
  },
  {
    title: "Creative meets technical.",
    description:
      "A combined understanding of design, software and practical technology.",
  },
  {
    title: "Built around your business.",
    description:
      "Considered solutions shaped by your needs, audience and goals.",
  },
  {
    title: "Clarity at every step.",
    description:
      "Open communication, clear expectations and thoughtful decisions.",
  },
] as const;

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <AboutHero />
      <div className={styles.founderBand}>
        <section
          id="meet-the-studio"
          tabIndex={-1}
          className={`container ${styles.founder}`}
          aria-labelledby="founder-name">
          <FounderMotion />
          <div className={styles.founderCopy}>
            <p className={styles.founderKicker}>01 / Behind the studio</p>
            <h2 id="founder-name">
              Good work starts with a genuine connection.
            </h2>
            <p className={styles.lead}>
              I&apos;m Sanjeewa, the founder of Clever Fennec Studio. My work
              brings design, software development and thoughtful technology
              together.
            </p>
            <div className={styles.story}>
              <p>
                With a degree in Software Engineering from Cardiff Metropolitan
                University and a background in independent web development, I
                approach digital projects from both a creative and technical
                perspective.
              </p>
              <p>
                I started Clever Fennec to bring that perspective to businesses
                through thoughtful websites, search visibility and practical
                automation. For me, the starting point is always understanding
                the business before designing the solution.
              </p>
            </div>
            <div className={styles.founderMeta}>
              <div className={styles.signature}>
                <div>
                  <strong>Sanjeewa Vipula Kumara</strong>
                  <span>Founder &amp; Developer</span>
                </div>
              </div>
              <a
                className={styles.portfolioLink}
                href={founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explore Sanjeewa's personal portfolio at sanjeewa.dev (opens in a new tab)">
                <span>Personal portfolio</span>
                <strong>sanjeewa.dev</strong>
                <Arrow diagonal />
              </a>
            </div>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.portraitFrame}>
              <Image
                className={styles.portraitImage}
                src={founderPortraitUrl}
                alt="Sanjeewa Vipula Kumara, founder of Clever Fennec Studio"
                fill
                sizes="(max-width: 650px) calc(100vw - 2rem), (max-width: 900px) 35rem, 40vw"
              />
            </div>
            <figcaption className={styles.portraitCaption}>
              <span>The founder / Sri Lanka</span>
              <span className={styles.founderDot} aria-hidden="true" />
            </figcaption>
          </figure>
        </section>
      </div>

      <section className={styles.beliefs} aria-labelledby="principles-title">
        <BeliefsMotion />
        <div className="container">
          <div className={styles.beliefsLabel}>
            <p className="eyebrow">02 / What we believe</p>
            <span className={styles.founderDot} aria-hidden="true" />
          </div>
          <div className={styles.beliefsIntro}>
            <h2 id="principles-title">
              Good work begins with the right thinking.
            </h2>
            <p>
              We believe the best digital experiences come from understanding
              people, asking the right questions and making thoughtful
              decisions.
            </p>
          </div>
          <ul className={styles.beliefsGrid}>
            {principles.map((principle) => (
              <li key={principle.title}>
                <BeliefIllustration kind={principle.illustration} />
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </li>
            ))}
          </ul>
          <div className={styles.beliefsFoot}>
            <span>Independent thinking.</span>
            <span>Considered action.</span>
          </div>
        </div>
      </section>

      <section
        className={styles.collaboration}
        aria-labelledby="relationship-title">
        <div className="container">
          <div className={styles.collaborationLabel}>
            <p className="eyebrow">03 / Why work with us</p>
            <span className={styles.founderDot} aria-hidden="true" />
          </div>
          <div className={styles.collaborationGrid}>
            <div className={styles.collaborationIntro}>
              <h2 id="relationship-title">
                Independent by choice. <span>Committed by nature.</span>
              </h2>
              <p>
                A closer working relationship, thoughtful decisions and digital
                solutions shaped around your business.
              </p>
              <CollaborationVisual />
            </div>
            <ol className={styles.collaborationBenefits}>
              {expectations.map((item, index) => (
                <li key={item.title}>
                  <span
                    className={styles.collaborationNumber}
                    aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.collaborationFoot}>
            <span>Based in Sri Lanka.</span>
            <span>Working internationally.</span>
          </div>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="about-contact-title">
        <AboutContactMotion />
        <div className="container">
          <div className={styles.contactLabel}>
            <p className="eyebrow">04 / Let&apos;s work together</p>
            <span className={styles.contactDot} aria-hidden="true" />
          </div>
          <div className={styles.contactBody}>
            <h2 id="about-contact-title">
              Good things begin with a conversation.
            </h2>
            <div>
              <p>
                Whether you have a clear idea or are exploring what&apos;s
                possible, we&apos;d love to hear about your business.
              </p>
              <Link href={routes.contact} className={styles.contactButton}>
                <span className={styles.contactArrow} aria-hidden="true">
                  <Arrow diagonal />
                </span>
                Discuss your project
              </Link>
            </div>
          </div>
          <div className={styles.contactFoot}>
            <span>Independent by nature.</span>
            <span>Intentional by design.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
