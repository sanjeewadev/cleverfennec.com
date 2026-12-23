"use client";

import { useEffect, useRef } from "react";
import styles from "./about.module.css";

export function FounderMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = marker.current?.closest("section");
    const portrait = section?.querySelector<HTMLElement>(`.${styles.portraitFrame}`);
    if (!portrait) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0, lit = false;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!lit) return;
      lit = false;
      portrait.removeAttribute("data-lit");
      for (const key of ["--portrait-x", "--portrait-y", "--portrait-light-x", "--portrait-light-y"]) portrait.style.removeProperty(key);
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || section?.querySelector(":focus-visible")) { reset(); return; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden || section?.querySelector(":focus-visible")) { reset(); return; }
        const rect = portrait.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        portrait.style.setProperty("--portrait-x", `${((x - rect.left) / rect.width - .5) * 4}px`);
        portrait.style.setProperty("--portrait-y", `${((y - rect.top) / rect.height - .5) * 3}px`);
        portrait.style.setProperty("--portrait-light-x", `${x - rect.left}px`);
        portrait.style.setProperty("--portrait-light-y", `${y - rect.top}px`);
        if (!lit) { lit = true; portrait.setAttribute("data-lit", "true"); }
      });
    };
    portrait.addEventListener("pointermove", move);
    portrait.addEventListener("pointerleave", reset);
    portrait.addEventListener("pointercancel", reset);
    section?.addEventListener("focusin", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      portrait.removeEventListener("pointermove", move);
      portrait.removeEventListener("pointerleave", reset);
      portrait.removeEventListener("pointercancel", reset);
      section?.removeEventListener("focusin", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
