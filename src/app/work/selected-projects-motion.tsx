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
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(`.${styles.projectVisual}, .${styles.projectButton}`) : null;
      if (!target || !gallery.contains(target)) { reset(); return; }
      if (target !== active) { reset(); active = target; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active || !media.matches || document.hidden) { reset(); return; }
        const rect = active.getBoundingClientRect();
        const isVisual = active.classList.contains(styles.projectVisual);
        const transform = isVisual ? "none" : getComputedStyle(active).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const left = rect.left - (matrix?.m41 ?? 0);
        const top = rect.top - (matrix?.m42 ?? 0);
        if (!rect.width || !rect.height || x < left || x > left + rect.width || y < top || y > top + rect.height) { reset(); return; }
        const nx = (x - left) / rect.width - .5;
        const ny = (y - top) / rect.height - .5;
        if (isVisual) {
          active.style.setProperty("--project-x", `${nx * 6}px`);
          active.style.setProperty("--project-y", `${ny * 4}px`);
          active.style.setProperty("--project-rx", `${-ny * 1.5}deg`);
          active.style.setProperty("--project-ry", `${nx * 1.5}deg`);
          active.style.setProperty("--cursor-x", `${Math.max(32, Math.min(rect.width - 32, x - left))}px`);
          active.style.setProperty("--cursor-y", `${Math.max(32, Math.min(rect.height - 32, y - top))}px`);
        } else {
          active.style.setProperty("--magnet-x", `${nx * 4}px`);
          active.style.setProperty("--magnet-y", `${ny * 3}px`);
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
