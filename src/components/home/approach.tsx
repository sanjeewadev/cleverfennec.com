"use client";

import { useEffect, useRef } from "react";
import styles from "./approach.module.css";

const stages = [
  { title: "Discover", description: "Understand your business, goals and challenges.", icon: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></> },
  { title: "Define", description: "Shape the right strategy, scope, cost and timeline.", icon: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></> },
  { title: "Create", description: "Design, develop and refine the solution together.", icon: <><path d="m4 20 4-1 12-12-3-3L5 16l-1 4ZM14 7l3 3"/></> },
  { title: "Deliver", description: "Test, launch and hand over with confidence.", icon: <><path d="M5 19 19 5M8 5h11v11"/></> },
];

export function Approach() {
  const stepsRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = stepsRef.current;
    if (!list) return;
    const media = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!active) return;
      active.removeAttribute("data-lit");
      active.style.removeProperty("--step-x");
      active.style.removeProperty("--step-y");
      active = null;
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(`.${styles.step}`) : null;
      if (!target || !list.contains(target)) { reset(); return; }
      if (active !== target) { reset(); active = target; }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active || !media.matches || document.hidden) { reset(); return; }
        const rect = active.getBoundingClientRect();
        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        active.style.setProperty("--step-x", `${x - rect.left}px`);
        active.style.setProperty("--step-y", `${y - rect.top}px`);
        active.setAttribute("data-lit", "true");
      });
    };
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerleave", reset);
    list.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", reset);
      list.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return (
    <section id="process" tabIndex={-1} className={styles.section} aria-labelledby="approach-heading">
      <p className={styles.eyebrow}>04 / How we work</p>
      <div className={styles.intro}>
        <h2 id="approach-heading">Clear thinking.<span>Considered execution.</span></h2>
        <p>From the first conversation to the final delivery, we keep the process clear, collaborative and focused on what matters to your business.</p>
      </div>
      <ol ref={stepsRef} className={styles.steps}>
        {stages.map((stage, index) => (
          <li className={styles.step} key={stage.title}>
            <span className={styles.dot} aria-hidden="true"/>
            <div className={styles.content}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{stage.icon}</svg>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.footer}>
        <span>Clarity at every step.</span>
        <span>Purpose in every decision.</span>
      </div>
    </section>
  );
}
