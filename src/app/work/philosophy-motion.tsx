"use client";

import { useEffect, useRef } from "react";
import styles from "./work.module.css";

export function PhilosophyMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = marker.current?.closest("section");
    const list = section?.querySelector<HTMLOListElement>(`.${styles.philosophyPrinciples}`);
    if (!list) return;
    const media = window.matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let active: HTMLLIElement | null = null;
    let frame = 0, x = 0, y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!active) return;
      active.removeAttribute("data-lit");
      active.style.removeProperty("--principle-x");
      active.style.removeProperty("--principle-y");
      active = null;
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      const item = event.target instanceof Element ? event.target.closest<HTMLLIElement>("li") : null;
      if (!item || item.parentElement !== list) { reset(); return; }
      if (item !== active) { reset(); active = item; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active || !media.matches || document.hidden) { reset(); return; }
        const rect = active.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        active.style.setProperty("--principle-x", `${x - rect.left}px`);
        active.style.setProperty("--principle-y", `${y - rect.top}px`);
        if (!active.hasAttribute("data-lit")) active.setAttribute("data-lit", "true");
      });
    };
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerleave", reset);
    list.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", reset);
      list.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
