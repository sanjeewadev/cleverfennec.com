"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { contactEmail, contactHref } from "@/lib/contact";
import { routes } from "@/lib/site";
import styles from "./contact.module.css";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const button = buttonRef.current;
    if (!section || !button) return;
    const media = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      section.removeAttribute("data-lit");
      button.style.removeProperty("--magnet-x");
      button.style.removeProperty("--magnet-y");
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden) { reset(); return; }
        const rect = section.getBoundingClientRect();
        const target = button.getBoundingClientRect();
        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        const dx = x - (target.left + target.width / 2);
        const dy = y - (target.top + target.height / 2);
        const near = Math.abs(dx) < target.width / 2 + 24 && Math.abs(dy) < target.height / 2 + 24;
        const magnet = near && !button.matches(":focus-visible");
        section.style.setProperty("--light-x", `${x - rect.left}px`);
        section.style.setProperty("--light-y", `${y - rect.top}px`);
        section.setAttribute("data-lit", "true");
        button.style.setProperty("--magnet-x", `${magnet ? Math.max(-7, Math.min(7, dx * .12)) : 0}px`);
        button.style.setProperty("--magnet-y", `${magnet ? Math.max(-5, Math.min(5, dy * .12)) : 0}px`);
      });
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    section.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      section.style.removeProperty("--light-x");
      section.style.removeProperty("--light-y");
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      section.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return (
    <section ref={sectionRef} id="contact" tabIndex={-1} className={styles.section} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.label}>
          <p>05 / Let&apos;s connect</p>
          <Arrow diagonal />
        </div>
        <div className={styles.intro}>
          <h2 id="contact-heading">Good things start<span>with a conversation.</span></h2>
          <p>Have an idea, a challenge or something you want to improve? Let&apos;s explore what&apos;s possible.</p>
          <Link ref={buttonRef} className={styles.button} href={routes.contact}>Let&apos;s talk <Arrow diagonal /></Link>
          <a className={styles.email} href={contactHref}>{contactEmail}</a>
        </div>
        <div className={styles.footer}>
          <span>Open to new projects.</span>
          <span>Working internationally.</span>
        </div>
      </div>
    </section>
  );
}
