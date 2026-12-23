"use client";

import { useEffect, useRef } from "react";
import styles from "./contact.module.css";

export function NextStepsMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = marker.current?.closest("section");
    const grid = section?.querySelector<HTMLOListElement>(`.${styles.steps}`);
    if (!grid) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let active: HTMLLIElement | null = null;
    let frame = 0, x = 0, y = 0;
    const clear = () => {
      if (!active) return;
      active.removeAttribute("data-lit");
      for (const key of ["--step-x", "--step-y", "--step-tilt-x", "--step-tilt-y"]) active.style.removeProperty(key);
      active = null;
    };
    const reset = () => { cancelAnimationFrame(frame); frame = 0; clear(); };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      const card = event.target instanceof Element ? event.target.closest<HTMLLIElement>("li") : null;
      if (!card || card.parentElement !== grid) { reset(); return; }
      if (active !== card) { reset(); active = card; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active || !media.matches || document.hidden) { reset(); return; }
        const rect = active.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        const px = (x - rect.left) / rect.width;
        const py = (y - rect.top) / rect.height;
        active.style.setProperty("--step-x", `${px * 100}%`);
        active.style.setProperty("--step-y", `${py * 100}%`);
        active.style.setProperty("--step-tilt-x", `${(.5 - py) * 2}deg`);
        active.style.setProperty("--step-tilt-y", `${(px - .5) * 2}deg`);
        if (!active.hasAttribute("data-lit")) active.setAttribute("data-lit", "true");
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
