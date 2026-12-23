"use client";

import { useEffect, useRef } from "react";
import styles from "./about.module.css";

export function CollaborationVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = stageRef.current;
    const section = stage?.closest("section");
    if (!stage || !section) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0;
    let active: HTMLElement | null = null, pending: HTMLElement | null = null;
    const clear = () => {
      if (!active) return;
      active.removeAttribute("data-lit");
      for (const key of ["--collab-x", "--collab-y", "--collab-light-x", "--collab-light-y", "--collab-tilt"]) active.style.removeProperty(key);
      active = null;
    };
    const reset = () => { cancelAnimationFrame(frame); frame = 0; pending = null; clear(); };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) { reset(); return; }
      const target = event.target.closest<HTMLElement>(`.${styles.collaborationStage}, .${styles.collaborationBenefits} > li`);
      if (!target || !section.contains(target)) { reset(); return; }
      pending = target; x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!pending || !media.matches || document.hidden) { reset(); return; }
        const rect = pending.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        if (active !== pending) { clear(); active = pending; active.setAttribute("data-lit", "true"); }
        active.style.setProperty("--collab-light-x", `${x - rect.left}px`);
        active.style.setProperty("--collab-light-y", `${y - rect.top}px`);
        if (active === stage) {
          active.style.setProperty("--collab-x", `${((x - rect.left) / rect.width - .5) * 8}px`);
          active.style.setProperty("--collab-y", `${((y - rect.top) / rect.height - .5) * 5}px`);
          active.style.setProperty("--collab-tilt", `${((x - rect.left) / rect.width - .5) * 3}deg`);
        }
      });
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    section.addEventListener("pointercancel", reset);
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
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return (
    <div className={styles.collaborationStage} aria-hidden="true" ref={stageRef}>
      <svg className={styles.collaborationSculpture} viewBox="0 0 440 270" fill="none" focusable="false">
        <defs>
          <linearGradient id="collab-ivory" x1="70" y1="40" x2="230" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#FFFDF8"/><stop offset="1" stopColor="#D8D0C3"/></linearGradient>
          <linearGradient id="collab-orange" x1="190" y1="30" x2="355" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#FF9A60"/><stop offset="1" stopColor="#E65316"/></linearGradient>
          <radialGradient id="collab-shadow"><stop stopColor="#34281D" stopOpacity=".2"/><stop offset="1" stopColor="#34281D" stopOpacity="0"/></radialGradient>
        </defs>
        <ellipse className={styles.collaborationShadow} cx="220" cy="239" rx="165" ry="22" fill="url(#collab-shadow)"/>
        <g className={styles.collaborationIvory} transform="rotate(-32 170 130)">
          <ellipse cx="176" cy="136" rx="67" ry="93" stroke="#B7AEA0" strokeWidth="34"/>
          <ellipse cx="170" cy="130" rx="67" ry="93" stroke="url(#collab-ivory)" strokeWidth="28"/>
        </g>
        <g className={styles.collaborationOrange} transform="rotate(32 270 130)">
          <ellipse cx="276" cy="136" rx="67" ry="93" stroke="#B83E12" strokeWidth="34"/>
          <ellipse cx="270" cy="130" rx="67" ry="93" stroke="url(#collab-orange)" strokeWidth="28"/>
        </g>
        <g className={styles.collaborationIvory} transform="rotate(-32 170 130)">
          <path d="M237 130 A67 93 0 0 1 170 223" stroke="#B7AEA0" strokeWidth="34" transform="translate(6 6)"/>
          <path d="M237 130 A67 93 0 0 1 170 223" stroke="url(#collab-ivory)" strokeWidth="28"/>
        </g>
      </svg>
      <div className={styles.collaborationCaption}><span>Built together.</span><span>01 — 04</span></div>
    </div>
  );
}
