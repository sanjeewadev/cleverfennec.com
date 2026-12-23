"use client";

import { useEffect, useRef } from "react";
import styles from "./services.module.css";

export function FinalContactMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = marker.current?.closest<HTMLElement>("section");
    const artwork = section;
    const button = section?.querySelector<HTMLAnchorElement>(`.${styles.finalContactButton}`);
    if (!section || !artwork || !button) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0;
    let magnetic = false;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (artwork.hasAttribute("data-lit")) {
        artwork.removeAttribute("data-lit");

      }
      if (magnetic) {
        button.style.removeProperty("--magnet-x");
        button.style.removeProperty("--magnet-y");
        magnetic = false;
      }
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden) { reset(); return; }
        const rect = artwork.getBoundingClientRect();
        const target = button.getBoundingClientRect();
        const transform = magnetic ? getComputedStyle(button).transform : "none";
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const inside = rect.width > 0 && rect.height > 0 && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        if (inside) {


          artwork.style.setProperty("--light-x", `${x - rect.left}px`);
          artwork.style.setProperty("--light-y", `${y - rect.top}px`);




          if (!artwork.hasAttribute("data-lit")) artwork.setAttribute("data-lit", "true");
        } else if (artwork.hasAttribute("data-lit")) {
          artwork.removeAttribute("data-lit");

        }
        const dx = x - (target.left - (matrix?.m41 ?? 0) + target.width / 2);
        const dy = y - (target.top - (matrix?.m42 ?? 0) + target.height / 2);
        const near = Math.abs(dx) < target.width / 2 + 14 && Math.abs(dy) < target.height / 2 + 14 && !button.matches(":focus-visible");
        if (near) {
          magnetic = true;
          button.style.setProperty("--magnet-x", `${Math.max(-3, Math.min(3, dx * .06))}px`);
          button.style.setProperty("--magnet-y", `${Math.max(-2, Math.min(2, dy * .06))}px`);
        } else if (magnetic) {
          button.style.removeProperty("--magnet-x");
          button.style.removeProperty("--magnet-y");
          magnetic = false;
        }
      });
    };
    button.addEventListener("focus", reset);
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
      artwork.style.removeProperty("--light-x");
      artwork.style.removeProperty("--light-y");
      button.removeEventListener("focus", reset);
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
  return <span ref={marker} hidden aria-hidden="true" />;
}
