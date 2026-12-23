"use client";

import { useEffect, useRef } from "react";
import styles from "./work.module.css";

export function FinalCtaMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = marker.current?.closest("section");
    const link = section?.querySelector<HTMLAnchorElement>(`.${styles.finalCtaLink}`);
    if (!section || !link) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0;
    let lit = false;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!lit) return;
      lit = false;
      section.removeAttribute("data-lit");
      section.style.removeProperty("--cta-light-x");
      section.style.removeProperty("--cta-light-y");
      link.style.removeProperty("--cta-magnet-x");
      link.style.removeProperty("--cta-magnet-y");
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || link.matches(":focus-visible")) { reset(); return; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden) { reset(); return; }
        const bounds = section.getBoundingClientRect();
        if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) { reset(); return; }
        const rect = link.getBoundingClientRect();
        const transform = getComputedStyle(link).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const dx = x - rect.left + (matrix?.m41 ?? 0) - rect.width / 2;
        const dy = y - rect.top + (matrix?.m42 ?? 0) - rect.height / 2;
        const near = Math.abs(dx) <= rect.width / 2 + 12 && Math.abs(dy) <= rect.height / 2 + 12;
        section.style.setProperty("--cta-light-x", `${x - bounds.left}px`);
        section.style.setProperty("--cta-light-y", `${y - bounds.top}px`);
        link.style.setProperty("--cta-magnet-x", `${near ? Math.max(-4, Math.min(4, dx * .07)) : 0}px`);
        link.style.setProperty("--cta-magnet-y", `${near ? Math.max(-3, Math.min(3, dy * .12)) : 0}px`);
        if (!lit) { lit = true; section.setAttribute("data-lit", "true"); }
      });
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    section.addEventListener("pointercancel", reset);
    section.addEventListener("focusin", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      section.removeEventListener("pointercancel", reset);
      section.removeEventListener("focusin", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
