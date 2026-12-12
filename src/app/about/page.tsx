import Link from "next/link";
import { PageShell } from "@/components/pages/page-shell";
import { Arrow } from "@/components/ui/arrow";
import { BrandMark } from "@/components/ui/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { approach } from "@/lib/home-content";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/site";
import styles from "./about.module.css";

const description = "Meet Clever Fennec Studio, an independent, founder-led digital studio in Sri Lanka. Website design, development and care with a straightforward, personal approach.";

export const metadata = pageMetadata("About the Studio", description);

const principles = [
  {
    title: "The business comes first.",
    description: "Before choosing a layout or technology, I want to understand what you do, who you serve and what your website needs to achieve.",
  },
  {
    title: "Make the essentials work.",
    description: "Good design is as much about finding information and taking the next step as it is about how a website looks. Clarity and usability guide the decisions.",
  },
  {
    title: "Think beyond launch.",
    description: "A website needs to stay useful. We consider content, maintenance and future improvements from the beginning, rather than adding complexity for its own sake.",
  },
] as const;

const expectations = [
  { title: "Direct communication", description: "You work with me, the person designing and developing your website." },
  { title: "Clear agreements", description: "We discuss deliverables, timeframes and costs before starting work, and agree on changes along the way." },
  { title: "A considered handover", description: "We review the finished website together and agree how content, access and ongoing support will be managed." },
] as const;

export default function AboutPage() {
  return (
    <PageShell
      label="About"
      title="Independent by design"
      description="Clever Fennec Studio is an independent digital studio based in Sri Lanka, working with businesses internationally. A personal approach to building better websites."
      introActions={<ButtonLink href={routes.work} variant="secondary">Explore our work</ButtonLink>}
    >
      <section className={styles.founder} aria-labelledby="founder-name">
        <div className={styles.founderCopy}>
          <p className="eyebrow">01 / Meet the founder</p>
          <h2 id="founder-name">Hi, I&apos;m Sanjeewa<span className={styles.period}>.</span></h2>
          <p className={styles.lead}>I bring design and software development together to build websites that fit the business behind them.</p>
          <div className={styles.story}>
            <p>I started Clever Fennec Studio as an independent space for thoughtful digital work. I believe small businesses deserve a website that communicates what makes them different, not simply another off-the-shelf design.</p>
            <p>My focus today is website design, development, improvements and care. As the studio grows, I want to explore other practical digital solutions where they genuinely make sense.</p>
            <p>For now, that means keeping the work focused, staying close to the details and being clear about what I can deliver.</p>
          </div>
          <div className={styles.signature}>
            <span className={styles.signatureMark} aria-hidden="true"><BrandMark /></span>
            <div>
              <strong>Sanjeewa Vipula Kumara</strong>
              <span>Founder &amp; developer</span>
            </div>
          </div>
        </div>
        <div className={styles.identity} aria-hidden="true">
          <div className={styles.identityTop}><span>CF / Studio identity</span><span>01</span></div>
          <div className={styles.emblem}>
            <span className={styles.orbit} />
            <span className={styles.mark}><BrandMark /></span>
          </div>
          <div className={styles.identityBottom}>
            <span>Clever by<br />nature.</span>
            <small>Independent<br />digital studio</small>
          </div>
        </div>
      </section>

      <section className={styles.principles} aria-labelledby="principles-title">
        <div className={styles.sectionHeading}>
          <div><p className="eyebrow">02 / What guides the work</p><h2 id="principles-title">Thoughtful before technical<span className={styles.period}>.</span></h2></div>
          <p>The aim is not to build the most complicated website. It is to make the right decisions for your business and the people using it.</p>
        </div>
        <ol className={styles.principleList}>
          {principles.map((principle, index) => (
            <li key={principle.title}>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.relationship} aria-labelledby="relationship-title">
        <div className={styles.relationshipIntro}>
          <p className="eyebrow">03 / Working together</p>
          <h2 id="relationship-title">One point of contact. A shared plan<span className={styles.period}>.</span></h2>
          <p>Based in Sri Lanka, I work remotely. A small, founder-led studio means we can have a direct conversation about your needs and decide whether the project is a good fit.</p>
        </div>
        <ol className={styles.expectations}>
          {expectations.map((item, index) => (
            <li key={item.title}>
              <span aria-hidden="true" className={styles.expectationNumber}>0{index + 1}</span>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.process} aria-labelledby="about-process-title">
        <div className={styles.sectionHeading}>
          <div><p className="eyebrow">04 / The process</p><h2 id="about-process-title">A clear path from idea to launch<span className={styles.period}>.</span></h2></div>
          <p>Each project is different, but the stages stay familiar. We agree on the scope first, review as we go and prepare the right next steps for launch.</p>
        </div>
        <ol className={styles.steps}>
          {approach.map((step, index) => (
            <li key={step.title}>
              <div className={styles.stepLabel}><span className={styles.number} aria-hidden="true">0{index + 1}</span><span aria-hidden="true" /></div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.workBand} aria-labelledby="about-work-title">
        <div>
          <p className="eyebrow">05 / A look at the work</p>
          <h2 id="about-work-title">See the ideas in practice<span className={styles.period}>.</span></h2>
          <p>The portfolio includes self-initiated website concepts that explore different audiences and business needs. Each case study explains the design choices and what the concept demonstrates.</p>
        </div>
        <div className={styles.workActions}>
          <ButtonLink href={routes.work}>View selected work</ButtonLink>
          <Link href={routes.services} className={styles.textLink}>Explore our services <Arrow /></Link>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="about-contact-title">
        <div className={styles.contactLabel}><p className="eyebrow">A conversation to start</p><span>Based in Sri Lanka / Working internationally</span></div>
        <div className={styles.contactBody}>
          <h2 id="about-contact-title">Let&apos;s make something useful.</h2>
          <div>
            <p>Tell me about your business and where you want to go with your website. We can work out the next step together.</p>
            <Link href={routes.contact} className={styles.contactButton}>Start a conversation <Arrow diagonal /></Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
