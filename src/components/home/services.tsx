"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { routes } from "@/lib/site";
import { Arrow } from "@/components/ui/arrow";
import styles from "./services.module.css";

// Homepage offer approved by the owner; shared service routes and enquiry
// options will be synchronized in the next development stage.
const offers = [
  { title: "Website Design & Development", description: "Thoughtfully designed, high-performing websites built around your business.", tags: "Web design / Development / E-commerce" },
  { title: "Search Engine Optimisation (SEO)", description: "Improve your website’s visibility, structure and search performance.", tags: "On-page SEO / Technical SEO" },
  { title: "AI & Business Automation", description: "Custom AI assistants, WhatsApp chatbots and intelligent business workflows.", tags: "WhatsApp AI / Chatbots / Automation" },
] as const;

export function Services() {
  const [active, setActive] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    const media = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      preview.style.removeProperty("--preview-x");
      preview.style.removeProperty("--preview-y");
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = preview.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        preview.style.setProperty("--preview-x", `${Math.max(-1, Math.min(1, (x - rect.left) / rect.width * 2 - 1)) * 6}px`);
        preview.style.setProperty("--preview-y", `${Math.max(-1, Math.min(1, (y - rect.top) / rect.height * 2 - 1)) * 5}px`);
      });
    };
    preview.addEventListener("pointermove", move);
    preview.addEventListener("pointerleave", reset);
    preview.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    return () => {
      reset();
      preview.removeEventListener("pointermove", move);
      preview.removeEventListener("pointerleave", reset);
      preview.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
    };
  }, []);
  return (
    <section id="services" tabIndex={-1} className={styles.section} aria-labelledby="services-heading">
      <p className={styles.eyebrow}>01 / What we do</p>
      <div className={styles.intro}>
        <h2 id="services-heading">Digital solutions.<span>Real purpose.</span></h2>
        <p>We combine design, technology and intelligent automation to help businesses build a stronger digital presence and work smarter.</p>
      </div>
      <div className={styles.layout}>
        <div className={styles.list}>
          {offers.map((offer, index) => (
            <div className={styles.row} key={offer.title}>
              <h3>
                <button type="button" className={styles.trigger} aria-expanded={active === index} aria-controls={`home-offer-${index}`} onClick={() => setActive(index)} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}>
                  <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.name}>{offer.title}</span>
                  <span className={styles.arrow} aria-hidden="true"><Arrow /></span>
                </button>
              </h3>
              <div id={`home-offer-${index}`} aria-hidden={active !== index} data-open={active === index} className={styles.description}>
                <div className={styles.descriptionInner}>
                  <p>{offer.description}</p>
                  <p className={styles.tags}>{offer.tags}</p>
                </div>
              </div>
            </div>
          ))}
          <Link href={routes.contact} className={styles.contact}>Discuss your project <Arrow /></Link>
        </div>
        <figure className={styles.figure}>
          <div ref={previewRef} className={styles.visual} data-service={active}>
            <div className={styles.artwork} key={active}>
            {active === 0 ? (
              <svg className={styles.websiteArt} viewBox="0 0 340 225" aria-hidden="true" focusable="false">
                {/* The same illustrative website is shown at desktop and mobile sizes. */}
                <g className={styles.desktopMockup}>
                  <rect x="25" y="20" width="260" height="172" rx="6" fill="#fff" stroke="#d1ccc3" />
                  <path d="M25 38H285" stroke="#deddd8" />
                  <g fill="#a7a49e"><circle cx="35" cy="29" r="2.4" /><circle cx="43" cy="29" r="2.4" /><circle cx="51" cy="29" r="2.4" /></g>
                  <rect x="38" y="49" width="24" height="6" rx="2" fill="#292b28" />
                  <path d="M181 52h22m9 0h22m9 0h25" stroke="#b8bdb5" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="38" y="66" width="234" height="71" rx="2" fill="#e6e8df" />
                  <g className={styles.mockupHeading} fill="#252825" fontSize="12.5">
                    <text x="49" y="88">Designed</text>
                    <text x="49" y="103">with purpose.</text>
                  </g>
                  <rect x="49" y="115" width="48" height="10" rx="5" fill="var(--color-orange)" />
                  <path d="M82 120h7m-3-3 3 3-3 3" fill="none" stroke="#171717" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="170" y="75" width="90" height="53" rx="2" fill="#bdc7b9" />
                  <path d="M170 128v-19l30-29 32 48Z" fill="#839887" />
                  <path d="M209 128V97l26-22h25v53Z" fill="#a4b4a1" />
                  <circle cx="237" cy="90" r="7" fill="#e9e4dc" />
                  <g fill="#eeeee9">
                    <rect x="38" y="148" width="73" height="23" rx="2" />
                    <rect x="118" y="148" width="73" height="23" rx="2" />
                    <rect x="198" y="148" width="73" height="23" rx="2" />
                  </g>
                  <g fill="#c1c3bc">
                    <rect x="38" y="178" width="48" height="4" rx="2" />
                    <rect x="118" y="178" width="48" height="4" rx="2" />
                    <rect x="198" y="178" width="48" height="4" rx="2" />
                  </g>
                </g>
                <g className={styles.mobileMockup}>
                  <rect x="248" y="77" width="67" height="137" rx="9" fill="#282b28" />
                  <rect x="252" y="81" width="59" height="129" rx="6" fill="#fff" />
                  <rect x="258" y="90" width="20" height="4" rx="2" fill="#292b28" />
                  <path d="M297 90h8m-8 4h8" stroke="#777e76" strokeWidth="1.2" strokeLinecap="round" />
                  <rect x="258" y="101" width="47" height="67" rx="2" fill="#e6e8df" />
                  <g className={styles.mockupHeading} fill="#252825" fontSize="5.8">
                    <text x="263" y="112">Designed</text>
                    <text x="263" y="119">with purpose.</text>
                  </g>
                  <rect x="263" y="124" width="23" height="5" rx="2.5" fill="var(--color-orange)" />
                  <rect x="263" y="134" width="37" height="29" rx="1.5" fill="#bdc7b9" />
                  <path d="M263 163v-10l12-15 14 25Z" fill="#839887" />
                  <path d="M280 163v-16l12-13h8v29Z" fill="#a4b4a1" />
                  <circle cx="291" cy="142" r="3.5" fill="#e9e4dc" />
                  <rect x="258" y="174" width="47" height="16" rx="2" fill="#eeeee9" />
                  <rect x="258" y="195" width="31" height="3" rx="1.5" fill="#c1c3bc" />
                </g>
              </svg>
            ) : active === 1 ? (
              <div className={styles.searchArt} aria-hidden="true">
                <div className={styles.searchBar}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><span>Search visibility</span></div>
                <div className={styles.searchResult}><small>Website structure</small><strong>Clear. Relevant. Discoverable.</strong><i/><i/></div>
                <div className={styles.searchResult}><small>Technical foundations</small><strong>Built for better discovery.</strong><i/><i/></div>
              </div>
            ) : (
              <div className={styles.phone} aria-hidden="true">
                <div className={styles.phoneHeader}><span>AI</span><div><strong>Business assistant</strong><small>Illustrative conversation</small></div></div>
                <div className={styles.chat}><p>Hello! How can I help?</p><p>Can I learn about your services?</p><p>Of course. What are you looking for?</p></div>
                <div className={styles.message}>Type a message… <span>↗</span></div>
              </div>
            )}
            </div>
          </div>
          <figcaption>{active === 0 ? "Responsive website design / Illustrative concept" : active === 1 ? "Search optimisation / Illustrative concept" : "AI messaging / Illustrative concept"}</figcaption>
        </figure>
      </div>
    </section>
  );
}
