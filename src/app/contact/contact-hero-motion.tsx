"use client";

import { useEffect, useRef } from "react";
import styles from "./contact.module.css";

export function ContactHeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const hero = marker.current?.closest("header");
    const cue = hero?.querySelector<HTMLElement>(`.${styles.heroArrow}`);
    if (!hero || !cue) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0, lit = false;
    const clearCue = () => {
      if (!cue.hasAttribute("data-magnetic")) return;
      cue.removeAttribute("data-magnetic");
      cue.style.removeProperty("--cue-x");
      cue.style.removeProperty("--cue-y");
    };
    const reset = () => {
      cancelAnimationFrame(frame); frame = 0;
      if (lit) {
        lit = false;
        hero.removeAttribute("data-lit");
        hero.style.removeProperty("--hero-light-x");
        hero.style.removeProperty("--hero-light-y");
      }
      clearCue();
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || hero.querySelector(":focus-visible")) { reset(); return; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden || hero.querySelector(":focus-visible")) { reset(); return; }
        const rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        hero.style.setProperty("--hero-light-x", `${x - rect.left}px`);
        hero.style.setProperty("--hero-light-y", `${y - rect.top}px`);
        if (!lit) { lit = true; hero.setAttribute("data-lit", "true"); }
        if (!cue.matches(":hover") && !cue.hasAttribute("data-magnetic")) return;
        const b = cue.getBoundingClientRect();
        const transform = getComputedStyle(cue).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const left = b.left - (matrix?.m41 ?? 0), top = b.top - (matrix?.m42 ?? 0);
        if (!b.width || !b.height || x < left || x > left + b.width || y < top || y > top + b.height) { clearCue(); return; }
        cue.style.setProperty("--cue-x", `${((x - left) / b.width - .5) * 5}px`);
        cue.style.setProperty("--cue-y", `${((y - top) / b.height - .5) * 5}px`);
        cue.setAttribute("data-magnetic", "true");
      });
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    hero.addEventListener("pointercancel", reset);
    hero.addEventListener("focusin", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      hero.removeEventListener("pointercancel", reset);
      hero.removeEventListener("focusin", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
