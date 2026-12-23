"use client";

import type { PointerEvent } from "react";
import styles from "./about.module.css";

export function CollaborationVisual() {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--collab-x", `${((event.clientX - rect.left) / rect.width - .5) * 12}px`);
    event.currentTarget.style.setProperty("--collab-y", `${((event.clientY - rect.top) / rect.height - .5) * 8}px`);
  }
  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--collab-x");
    event.currentTarget.style.removeProperty("--collab-y");
  }
  return (
    <div className={styles.collaborationStage} aria-hidden="true" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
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
