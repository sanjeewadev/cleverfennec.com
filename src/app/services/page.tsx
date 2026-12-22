import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button-link";
import { approach, selectedProjects, services } from "@/lib/home-content";
import { projectDetails } from "@/lib/project-details";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceDetails, serviceQuestions } from "@/lib/service-details";
import { projectPath, routes } from "@/lib/site";
import styles from "./services.module.css";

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
          <div className={styles.heroLabels}><a href="#design-development">01 / Websites</a><a href="#seo">02 / SEO</a><span>03 / AI &amp; Automation</span></div>
        </div>
      </header>
      <div id="service-overview" className={styles.websiteOverview}>
        <section id="design-development" tabIndex={-1} className={`container ${styles.websiteService}`} aria-labelledby="design-development-heading">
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

      <div className={`container ${styles.pageContent}`}>
      <div className={styles.serviceList}>
        {services.filter((service) => service.id === "website-care").map((service, index) => {
          const detail = serviceDetails[service.id];
          return (
            <section key={service.id} id={service.id} tabIndex={-1} className={styles.service} aria-labelledby={`${service.id}-heading`}>
              <div className={styles.serviceHeader}>
                <div>
                  <p className={styles.serviceIndex}><span aria-hidden="true">{number(index + 2)}</span> / Care</p>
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
      </div>
    </main>
  );
}
