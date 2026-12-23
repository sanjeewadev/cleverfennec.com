"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
              <div className={styles.website}>
                <div className={styles.browser} aria-hidden="true"><i/><i/><i/></div>
                <div className={styles.screen}><Image src="/images/work/terrain-outdoor-co.webp" alt="Terrain Outdoor Co. independent website concept" fill sizes="(max-width: 760px) 80vw, 40vw" /></div>
              </div>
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
          <figcaption>{active === 0 ? "Terrain Outdoor Co. / Independent concept" : active === 1 ? "Search optimisation / Illustrative concept" : "AI messaging / Illustrative concept"}</figcaption>
        </figure>
      </div>
    </section>
  );
}
