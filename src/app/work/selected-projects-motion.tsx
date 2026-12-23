"use client";

import { useEffect, useRef } from "react";
import styles from "./work.module.css";

export function SelectedProjectsMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const gallery = marker.current?.closest("section");
    if (!gallery) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let active: HTMLElement | null = null;
    let frame = 0, x = 0, y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!active) return;
      active.removeAttribute("data-lit");
      for (const name of ["--project-x", "--project-y", "--project-rx", "--project-ry", "--cursor-x", "--cursor-y", "--magnet-x", "--magnet-y"]) active.style.removeProperty(name);
      active = null;
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || gallery.querySelector(":focus-visible")) { reset(); return; }
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(`.${styles.projectVisual}, .${styles.caseLink}`) : null;
      if (!target || !gallery.contains(target)) { reset(); return; }
      if (target !== active) { reset(); active = target; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active || !media.matches || document.hidden) { reset(); return; }
        const rect = active.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        const nx = (x - rect.left) / rect.width - .5;
        const ny = (y - rect.top) / rect.height - .5;
        if (active.classList.contains(styles.projectVisual)) {
          active.style.setProperty("--project-x", `${nx * 8}px`);
          active.style.setProperty("--project-y", `${ny * 6}px`);
          active.style.setProperty("--project-rx", `${-ny * 2}deg`);
          active.style.setProperty("--project-ry", `${nx * 2}deg`);
          active.style.setProperty("--cursor-x", `${Math.max(34, Math.min(rect.width - 34, x - rect.left))}px`);
          active.style.setProperty("--cursor-y", `${Math.max(34, Math.min(rect.height - 34, y - rect.top))}px`);
        } else {
          active.style.setProperty("--magnet-x", `${nx * 6}px`);
          active.style.setProperty("--magnet-y", `${ny * 4}px`);
        }
        if (!active.hasAttribute("data-lit")) active.setAttribute("data-lit", "true");
      });
    };
    gallery.addEventListener("pointermove", move);
    gallery.addEventListener("pointerleave", reset);
    gallery.addEventListener("pointercancel", reset);
    gallery.addEventListener("focusin", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      gallery.removeEventListener("pointermove", move);
      gallery.removeEventListener("pointerleave", reset);
      gallery.removeEventListener("pointercancel", reset);
      gallery.removeEventListener("focusin", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
