"use client";

import { useEffect, useRef } from "react";
import styles from "./about.module.css";

export function BeliefsMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const grid = marker.current?.closest("section")?.querySelector<HTMLUListElement>(`.${styles.beliefsGrid}`);
    if (!grid) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0;
    let active: HTMLLIElement | null = null;
    let pending: HTMLLIElement | null = null;
    const clear = () => {
      if (!active) return;
      active.removeAttribute("data-lit");
      for (const key of ["--belief-x", "--belief-y", "--belief-tilt"]) active.style.removeProperty(key);
      active = null;
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pending = null;
      clear();
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      const card = event.target instanceof Element ? event.target.closest<HTMLLIElement>("li") : null;
      if (!card || card.parentElement !== grid) { reset(); return; }
      pending = card;
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden || !pending) { reset(); return; }
        const rect = pending.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        if (active !== pending) {
          clear();
          active = pending;
          active.setAttribute("data-lit", "true");
        }
        active.style.setProperty("--belief-x", `${x - rect.left}px`);
        active.style.setProperty("--belief-y", `${y - rect.top}px`);
        active.style.setProperty("--belief-tilt", `${((x - rect.left) / rect.width - .5) * 2.5}deg`);
      });
    };
    grid.addEventListener("pointermove", move);
    grid.addEventListener("pointerleave", reset);
    grid.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      grid.removeEventListener("pointermove", move);
      grid.removeEventListener("pointerleave", reset);
      grid.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
