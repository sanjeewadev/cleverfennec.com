"use client";

import { useEffect, useRef } from "react";
import styles from "./services.module.css";

export function ServicesHeroMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const hero = marker.current?.closest<HTMLElement>("header");
    const artwork = hero?.querySelector<HTMLElement>(`.${styles.heroArtwork}`);
    const button = hero?.querySelector<HTMLAnchorElement>(`.${styles.heroButton}`);
    if (!hero || !artwork || !button) return;
    const media = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      artwork.removeAttribute("data-lit");
      for (const name of ["--art-x", "--art-y", "--art-rx", "--art-ry"]) artwork.style.removeProperty(name);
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
        const rect = artwork.getBoundingClientRect();
        const inside = rect.width > 0 && rect.height > 0 && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        if (inside) {
          const nx = (x - rect.left) / rect.width * 2 - 1;
          const ny = (y - rect.top) / rect.height * 2 - 1;
          artwork.style.setProperty("--light-x", `${x - rect.left}px`);
          artwork.style.setProperty("--light-y", `${y - rect.top}px`);
          artwork.style.setProperty("--art-x", `${nx * 7}px`);
          artwork.style.setProperty("--art-y", `${ny * 4}px`);
          artwork.style.setProperty("--art-rx", `${-ny * 1.2}deg`);
          artwork.style.setProperty("--art-ry", `${nx * 1.8}deg`);
          artwork.setAttribute("data-lit", "true");
        } else if (artwork.hasAttribute("data-lit")) {
          artwork.removeAttribute("data-lit");
          for (const name of ["--art-x", "--art-y", "--art-rx", "--art-ry"]) artwork.style.removeProperty(name);
        }
        const target = button.getBoundingClientRect();
        const transform = getComputedStyle(button).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const dx = x - (target.left - (matrix?.m41 ?? 0) + target.width / 2);
        const dy = y - (target.top - (matrix?.m42 ?? 0) + target.height / 2);
        const near = Math.abs(dx) < target.width / 2 + 20 && Math.abs(dy) < target.height / 2 + 20 && !button.matches(":focus-visible");
        button.style.setProperty("--magnet-x", `${near ? Math.max(-5, Math.min(5, dx * .1)) : 0}px`);
        button.style.setProperty("--magnet-y", `${near ? Math.max(-3, Math.min(3, dy * .1)) : 0}px`);
      });
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    hero.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      artwork.style.removeProperty("--light-x");
      artwork.style.removeProperty("--light-y");
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      hero.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return <span ref={marker} hidden aria-hidden="true" />;
}
