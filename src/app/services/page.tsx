import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { contactEmail, contactHref } from "@/lib/contact";
import { selectedProjects } from "@/lib/home-content";
import { projectDetails } from "@/lib/project-details";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceQuestions } from "@/lib/service-details";
import { routes } from "@/lib/site";
import styles from "./services.module.css";
import { ServicesHeroMotion } from "./hero-motion";
import { WebsiteFeatureMotion } from "./website-motion";
import { SeoFeatureMotion } from "./seo-motion";
import { AiFeatureMotion } from "./ai-motion";
import { ApproachFeatureMotion } from "./approach-motion";
import { FaqFeatureMotion } from "./faq-motion";
import { FinalContactMotion } from "./final-contact-motion";

const description = "From thoughtful websites to search visibility and intelligent automation, we create digital solutions with a clear purpose.";

export const metadata = pageMetadata("Services", description);

const number = (index: number) => String(index + 1).padStart(2, "0");
const seoOfferings = ["SEO audits & strategy", "On-page SEO", "Technical SEO", "Local SEO"] as const;
const websiteOfferings = [
  "Custom website design",
  "Website development",
  "E-commerce websites",
  "Website redesign",
] as const;

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className={styles.hero}>
        <ServicesHeroMotion />
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.heroBreadcrumb}><Link href={routes.home}>Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
          <div className={styles.heroIntro}>
            <p className={styles.heroKicker}>Design · Technology · Intelligence</p>
            <h1>Built for your business.<span>Designed for what&apos;s next.</span></h1>
            <p className={styles.heroDescription}>{description}</p>
            <a className={styles.heroButton} href="#service-overview">Explore our services <span aria-hidden="true">↓</span></a>
          </div>
          <div className={styles.heroArtwork} aria-hidden="true">
            <svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMid slice" focusable="false">
              <defs>
                <linearGradient id="service-stone" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#faf7ef"/><stop offset="1" stopColor="#b7ada0"/></linearGradient>
                <linearGradient id="service-metal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a1a5a4"/><stop offset=".45" stopColor="#f4f5f3"/><stop offset="1" stopColor="#737a79"/></linearGradient>
                <linearGradient id="service-orange" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff9a58"/><stop offset="1" stopColor="#d54a14"/></linearGradient>
              </defs>
              <ellipse cx="610" cy="293" rx="355" ry="17" fill="#aaa49a" opacity=".18"/>
              <g className={styles.heroForms}>
                <path d="M330 265V112Q330 45 397 45H493Q560 45 560 112V265H485V123H405V265Z" fill="url(#service-stone)" stroke="#bcb5a9" strokeWidth="1"/>
                <path d="M455 265 585 45H665L795 265H705L625 125 545 265Z" fill="url(#service-metal)" stroke="#a5aaa8" strokeWidth="1"/>
                <path d="M725 265V120Q725 75 770 75H835Q880 75 880 120V265H810V145H795V265Z" fill="url(#service-orange)"/>
              </g>
            </svg>
          </div>
          <div className={styles.heroLabels}><a href="#design-development">01 / Websites</a><a href="#seo">02 / SEO</a><a href="#ai-automation">03 / AI &amp; Automation</a></div>
        </div>
      </header>
      <div id="service-overview" className={styles.websiteOverview}>
        <section id="design-development" tabIndex={-1} className={`container ${styles.websiteService}`} aria-labelledby="design-development-heading">
          <WebsiteFeatureMotion />
          <div className={styles.websiteCopy}>
            <p className={styles.websiteKicker}>Website Design &amp; Development</p>
            <h2 id="design-development-heading">More than a website. <span>A better digital presence.</span></h2>
            <p className={styles.websiteDescription}>We design and develop thoughtful, high-performing websites that reflect your business and connect with your customers.</p>
            <ul className={styles.websiteOfferings}>
              {websiteOfferings.map((offering) => (
                <li key={offering}><span aria-hidden="true"><Arrow diagonal /></span>{offering}</li>
              ))}
            </ul>
            <Link href={routes.contact} className={styles.websiteButton}>Discuss your website <Arrow diagonal /></Link>
          </div>
          <figure className={styles.websiteFigure}>
            <div className={styles.websiteShowcase}>
              {selectedProjects.map((project) => {
                const mobile = projectDetails[project.id].journey.mobile;
                return (
                  <div className={styles.websiteExample} key={project.id}>
                    <div className={styles.websiteDesktop}>
                      <div className={styles.websiteBrowser} aria-hidden="true"><i /><i /><i /></div>
                      <Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 900px) 65vw, (max-width: 1440px) 37vw, 490px" />
                    </div>
                    <div className={styles.websiteMobile}>
                      <Image src={mobile.src} alt={mobile.alt} width={mobile.width} height={mobile.height} sizes="(max-width: 900px) 20vw, (max-width: 1440px) 12vw, 140px" />
                    </div>
                  </div>
                );
              })}
            </div>
            <figcaption className={styles.websiteCaption}>
              <span>Terrain Outdoor Co. · Forma Dental Studio</span>
              <span>Independent concepts</span>
            </figcaption>
          </figure>
        </section>
      </div>

      <section id="seo" tabIndex={-1} className={styles.seoSection} aria-labelledby="seo-heading">
        <SeoFeatureMotion />
        <div className={`container ${styles.seoLayout}`}>
          <div className={styles.websiteCopy}>
            <p className={styles.websiteKicker}>02 / Search Engine Optimisation</p>
            <h2 id="seo-heading">Be discovered. <span>Be found by the right people.</span></h2>
            <p className={styles.websiteDescription}>We improve your website&apos;s search visibility, technical foundation and content structure to help the right customers discover your business.</p>
            <ul className={styles.websiteOfferings}>
              {seoOfferings.map((offering) => <li key={offering}><span aria-hidden="true"><Arrow diagonal /></span>{offering}</li>)}
            </ul>
            <Link href={routes.contact} className={styles.websiteButton}>Discuss your SEO goals <Arrow diagonal /></Link>
          </div>
          <figure className={styles.seoFigure}>
            <div className={styles.seoStage} aria-hidden="true">
              <div className={styles.seoPanel}>
                <div className={styles.seoPanelHeader}><strong>Search performance</strong><Arrow diagonal /></div>
                <p className={styles.seoSmall}>Illustrative performance overview</p>
                <svg className={styles.seoChart} viewBox="0 0 320 140" focusable="false">
                  {[20,55,90,125].map(y => <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="#deded9" strokeDasharray="4 4" />)}
                  <path d="M0 120 C30 120 35 95 60 100 S95 110 115 80 S150 90 175 55 S210 70 240 36 S285 45 320 12 L320 140 H0 Z" fill="#ff6b24" opacity=".09" />
                  <path className={styles.seoTrend} d="M0 120 C30 120 35 95 60 100 S95 110 115 80 S150 90 175 55 S210 70 240 36 S285 45 320 12" pathLength="1" fill="none" stroke="#d94e0c" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <div className={styles.seoChecks}>{["Search visibility", "Website structure", "Technical performance"].map(item => <div key={item}><span className={styles.seoCheck}>✓</span>{item}</div>)}</div>
              </div>
              <div className={styles.seoSearch}>
                <div className={styles.seoSearchBar}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg><span>Find a business</span></div>
                <p className={styles.seoSmall}>yourbusiness.example</p>
                <strong>Your business. Easier to discover.</strong>
                <div className={styles.seoSkeleton}/><div className={styles.seoSkeleton}/>
              </div>
            </div>
            <figcaption className={styles.websiteCaption}><span>Illustrative SEO concept</span><span>Not client results</span></figcaption>
          </figure>
        </div>
      </section>

      <section id="ai-automation" tabIndex={-1} className={styles.aiSection} aria-labelledby="ai-heading">
        <AiFeatureMotion />
        <div className={`container ${styles.aiLayout}`}>
          <div className={styles.websiteCopy}>
            <p className={styles.websiteKicker}><span className={styles.aiDot} aria-hidden="true"/>03 / AI &amp; Business Automation</p>
            <h2 id="ai-heading">Work smarter. <span>Connect better.</span></h2>
            <p className={styles.websiteDescription}>We build intelligent digital solutions that simplify everyday operations, improve customer interactions and help your business work more efficiently.</p>
            <ul className={styles.websiteOfferings}>
              {["Custom WhatsApp AI assistants", "AI chatbots", "Business workflow automation", "Custom AI integrations"].map(offering => <li key={offering}><span aria-hidden="true"><Arrow diagonal /></span>{offering}</li>)}
            </ul>
            <Link href={routes.contact} className={styles.websiteButton}>Discuss your automation needs <Arrow diagonal /></Link>
          </div>
          <figure className={styles.aiFigure}>
            <div className={styles.aiStage} aria-hidden="true">
              <div className={styles.aiConversation}>
                <div className={styles.aiChatHeader}>
                  <span className={styles.aiAvatar}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.5-.7L4 20l1.2-4.3A8 8 0 1 1 20 11.5Z"/><path d="M8 12h8"/></svg></span>
                  <div><strong>Business assistant</strong><p>AI-powered conversation</p></div>
                </div>
                <div className={styles.aiMessages}>
                  {["Hi! Can I book an appointment?", "Of course! Which day works best for you?", "Tomorrow afternoon.", "I’ll check the available appointments for you."].map((message,index)=><p key={message} className={index%2 ? styles.aiReply : styles.aiMessage} style={{animationDelay: `${index*130}ms`}}>{message}</p>)}
                </div>
              </div>
              <div className={styles.aiWorkflow}>
                <p>Intelligent workflow</p>
                <div className={styles.aiNodes}>
                  {["Receive","Process","Respond"].map((step,index)=><div className={styles.aiNode} key={step}><span>{number(index)}</span><strong>{step}</strong></div>)}
                </div>
              </div>
            </div>
            <figcaption className={styles.websiteCaption}><span>Illustrative AI &amp; automation concept</span><span>Not a live assistant</span></figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.approachFeature} aria-labelledby="services-process">
        <ApproachFeatureMotion />
        <div className="container">
          <div className={styles.approachTop}><p>04 / How we work</p><Arrow diagonal /></div>
          <div className={styles.approachLayout}>
            <div className={styles.approachIntro}>
              <h2 id="services-process">Less complexity. <span>More clarity.</span></h2>
              <p>Every business is different. We keep our process flexible, collaborative and focused on finding the right solution for yours.</p>
              <p className={styles.approachMotto}><span aria-hidden="true"/>Purpose before technology.</p>
            </div>
            <ol className={styles.approachStages}>
              {[
                {title:"Understand.",description:"We listen, explore your challenges and understand what your business needs."},
                {title:"Define.",description:"We agree on the right solution, project scope, cost and timeline."},
                {title:"Make it happen.",description:"We create, refine and deliver with clear communication throughout."}
              ].map((stage,index)=><li key={stage.title}>
                <div className={styles.approachStageTop}><span aria-hidden="true">{number(index)}</span><span className={styles.approachIcon} aria-hidden="true">
                  {index===0 ? <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M3 4h15v11H8l-5 4z"/><path d="M18 8h3v12l-4-3h-6"/></svg> : index===1 ? <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></svg> : <Arrow diagonal />}
                </span></div>
                <h3>{stage.title}</h3><p>{stage.description}</p>
              </li>)}
            </ol>
          </div>
          <div className={styles.approachFoot}><span>Direct collaboration.</span><span>Clear expectations.</span></div>
        </div>
      </section>

      <section className={styles.faqFeature} aria-labelledby="services-faq">
        <FaqFeatureMotion />
        <div className="container">
          <div className={styles.approachTop}><p>05 / Good to know</p><Arrow diagonal /></div>
          <div className={styles.faqLayout}>
            <div className={styles.faqFeatureIntro}>
              <h2 id="services-faq">Good questions. <span>Clear answers.</span></h2>
              <p>A few things worth knowing before we start working together.</p>
              <div className={styles.faqContact}><p>Still have a question?</p><Link href={routes.contact}>Let&apos;s talk <Arrow diagonal /></Link></div>
            </div>
            <div className={styles.faqAccordion}>
              {serviceQuestions.map(({question,answer},index)=>(
                <details key={question} name="services-faq-group" open={index===0}>
                  <summary><span className={styles.faqNumber} aria-hidden="true">{number(index)}</span><span>{question}</span><span className={styles.faqToggle} aria-hidden="true"/></summary>
                  <div className={styles.faqAnswer}><p>{answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.finalContact} aria-labelledby="services-contact">
        <FinalContactMotion />
        <div className="container">
          <div className={styles.finalContactTop}><p>06 / Let&apos;s get started</p><Arrow diagonal /></div>
          <div className={styles.finalContactBody}>
            <h2 id="services-contact">Your next step. <span>Let&apos;s make it count.</span></h2>
            <div className={styles.finalContactCopy}>
              <p>Whether you need a new website, better search visibility or smarter business automation, let&apos;s find the right solution together.</p>
              <Link className={styles.finalContactButton} href={routes.contact}>Discuss your project <Arrow diagonal /></Link>
              <div className={styles.finalContactEmail}><p>Prefer email?</p><a href={contactHref}>{contactEmail}</a></div>
            </div>
          </div>
          <div className={styles.finalContactFoot}><span>Purpose-driven solutions.</span><span><i aria-hidden="true"/>Open to new projects.</span></div>
        </div>
      </section>
    </main>
  );
}
