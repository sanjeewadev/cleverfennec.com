"use client";

import { useEffect, useRef } from "react";
import styles from "./contact.module.css";

export function ContactMotion() {
  const markerRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = markerRef.current?.closest<HTMLElement>("section");
    const button = section?.querySelector<HTMLAnchorElement>(`.${styles.button}`);
    if (!section || !button) return;
    const media = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!section.hasAttribute("data-lit")) return;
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
        const transform = getComputedStyle(button).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        const dx = x - (target.left - (matrix?.m41 ?? 0) + target.width / 2);
        const dy = y - (target.top - (matrix?.m42 ?? 0) + target.height / 2);
        const near = Math.abs(dx) < target.width / 2 + 24 && Math.abs(dy) < target.height / 2 + 24;
        const magnet = near && !button.matches(":focus-visible");
        section.style.setProperty("--light-x", `${x - rect.left}px`);
        section.style.setProperty("--light-y", `${y - rect.top}px`);
        section.setAttribute("data-lit", "true");
        button.style.setProperty("--magnet-x", `${magnet ? Math.max(-5, Math.min(5, dx * .1)) : 0}px`);
        button.style.setProperty("--magnet-y", `${magnet ? Math.max(-3, Math.min(3, dy * .1)) : 0}px`);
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
  return <span ref={markerRef} hidden aria-hidden="true" />;
}
