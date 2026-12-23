"use client";

import { useEffect, useRef } from "react";
import styles from "./about.module.css";

export function AboutContactMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = marker.current?.closest("section");
    const button = section?.querySelector<HTMLElement>(`.${styles.contactButton}`);
    if (!section || !button) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0, lit = false;
    const clearButton = () => {
      if (!button.hasAttribute("data-magnetic")) return;
      button.removeAttribute("data-magnetic");
      button.style.removeProperty("--about-contact-x");
      button.style.removeProperty("--about-contact-y");
    };
    const reset = () => {
      cancelAnimationFrame(frame); frame = 0;
      if (lit) {
        lit = false;
        section.removeAttribute("data-lit");
        section.style.removeProperty("--about-light-x");
        section.style.removeProperty("--about-light-y");
      }
      clearButton();
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || section.querySelector(":focus-visible")) { reset(); return; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden || section.querySelector(":focus-visible")) { reset(); return; }
        const rect = section.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        section.style.setProperty("--about-light-x", `${x - rect.left}px`);
        section.style.setProperty("--about-light-y", `${y - rect.top}px`);
        if (!lit) { lit = true; section.setAttribute("data-lit", "true"); }
        if (!button.matches(":hover") && !button.hasAttribute("data-magnetic")) return;
        const b = button.getBoundingClientRect();
        const transform = getComputedStyle(button).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const left = b.left - (matrix?.m41 ?? 0), top = b.top - (matrix?.m42 ?? 0);
        if (!b.width || !b.height || x < left || x > left + b.width || y < top || y > top + b.height) { clearButton(); return; }
        button.style.setProperty("--about-contact-x", `${((x - left) / b.width - .5) * 6}px`);
        button.style.setProperty("--about-contact-y", `${((y - top) / b.height - .5) * 4}px`);
        button.setAttribute("data-magnetic", "true");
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
