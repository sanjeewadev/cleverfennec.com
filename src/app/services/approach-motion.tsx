"use client";

import { useEffect, useRef } from "react";
import styles from "./services.module.css";

export function ApproachFeatureMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = marker.current?.closest("section");
    const list = section?.querySelector<HTMLOListElement>(`.${styles.approachStages}`);
    if (!list) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!active) return;
      active.removeAttribute("data-lit");
      active.style.removeProperty("--step-x");
      active.style.removeProperty("--step-y");
      active = null;
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("li") : null;
      if (!target || target.parentElement !== list) { reset(); return; }
      if (target !== active) { reset(); active = target; }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active || !media.matches || document.hidden) { reset(); return; }
        const rect = active.getBoundingClientRect();
        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        active.style.setProperty("--step-x", `${x - rect.left}px`);
        active.style.setProperty("--step-y", `${y - rect.top}px`);
        if (!active.hasAttribute("data-lit")) active.setAttribute("data-lit", "true");
      });
    };
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerleave", reset);
    list.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", reset);
      list.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
