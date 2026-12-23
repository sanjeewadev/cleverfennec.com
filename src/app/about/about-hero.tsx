"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { routes } from "@/lib/site";
import styles from "./about.module.css";

export function AboutHero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = root.current;
    const stage = hero?.querySelector<HTMLElement>(`.${styles.aboutStage}`);
    const button = hero?.querySelector<HTMLAnchorElement>(`.${styles.aboutHeroButton}`);
    if (!hero || !stage || !button) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0;
    let lit = false, magnetic = false;
    const resetStage = () => {
      if (!lit) return;
      lit = false;
      stage.removeAttribute("data-lit");
      for (const key of ["--about-x", "--about-y", "--about-rx", "--about-ry", "--about-light-x", "--about-light-y"]) stage.style.removeProperty(key);
    };
    const resetButton = () => {
      if (!magnetic) return;
      magnetic = false;
      button.style.removeProperty("--about-magnet-x");
      button.style.removeProperty("--about-magnet-y");
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      resetStage();
      resetButton();
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || hero.querySelector(":focus-visible")) { reset(); return; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden || hero.querySelector(":focus-visible")) { reset(); return; }
        const rect = stage.getBoundingClientRect();
        if (rect.width && rect.height && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
          const nx = (x - rect.left) / rect.width - .5;
          const ny = (y - rect.top) / rect.height - .5;
          stage.style.setProperty("--about-x", `${nx * 7}px`);
          stage.style.setProperty("--about-y", `${ny * 4}px`);
          stage.style.setProperty("--about-rx", `${-ny * 1.4}deg`);
          stage.style.setProperty("--about-ry", `${nx * 1.8}deg`);
          stage.style.setProperty("--about-light-x", `${x - rect.left}px`);
          stage.style.setProperty("--about-light-y", `${y - rect.top}px`);
          if (!lit) { lit = true; stage.setAttribute("data-lit", "true"); }
        } else resetStage();
        const b = button.getBoundingClientRect();
        const transform = getComputedStyle(button).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const dx = x - b.left + (matrix?.m41 ?? 0) - b.width / 2;
        const dy = y - b.top + (matrix?.m42 ?? 0) - b.height / 2;
        if (Math.abs(dx) <= b.width / 2 + 12 && Math.abs(dy) <= b.height / 2 + 12) {
          magnetic = true;
          button.style.setProperty("--about-magnet-x", `${Math.max(-3, Math.min(3, dx * .06))}px`);
          button.style.setProperty("--about-magnet-y", `${Math.max(-2, Math.min(2, dy * .09))}px`);
        } else resetButton();
      });
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    hero.addEventListener("pointercancel", reset);
    hero.addEventListener("focusin", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      hero.removeEventListener("pointercancel", reset);
      hero.removeEventListener("focusin", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return (
    <header ref={root} className={styles.aboutHero}>
      <div className="container">
        <nav className={styles.aboutBreadcrumb} aria-label="Breadcrumb">
          <Link href={routes.home}>Home</Link><span aria-hidden="true">/</span><span aria-current="page">About</span>
        </nav>
        <div className={styles.aboutHeroIntro}>
          <p className={styles.aboutKicker}>Independent digital &amp; technology studio</p>
          <h1>Independent by nature.{" "}<span>Intentional by design.</span></h1>
          <p className={styles.aboutDescription}>We bring thoughtful design, technology and independent thinking together to create meaningful digital experiences for businesses.</p>
          <a href="#meet-the-studio" className={styles.aboutHeroButton}>Meet the studio <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.aboutStage} aria-hidden="true">
          <svg className={styles.aboutSculpture} viewBox="0 0 720 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="about-orange" x1="250" y1="30" x2="460" y2="260" gradientUnits="userSpaceOnUse"><stop stopColor="#FF985D"/><stop offset="1" stopColor="#E95113"/></linearGradient>
              <linearGradient id="about-stone" x1="180" y1="50" x2="450" y2="270" gradientUnits="userSpaceOnUse"><stop stopColor="#F8F5EF"/><stop offset="1" stopColor="#BDB5A8"/></linearGradient>
              <radialGradient id="about-shadow"><stop stopColor="#34281D" stopOpacity=".24"/><stop offset="1" stopColor="#34281D" stopOpacity="0"/></radialGradient>
            </defs>
            <ellipse className={styles.aboutShadow} cx="360" cy="266" rx="205" ry="24" fill="url(#about-shadow)"/>
            <g className={styles.aboutStoneForm}>
            <path d="M174 243L270 53L350 111L287 243Z" fill="url(#about-stone)"/>
            <path d="M270 53L296 45L376 103L350 111Z" fill="#FFFDF8"/>
            <path d="M350 111L376 103L313 243L287 243Z" fill="#A69E91"/>
            </g>
            <g className={styles.aboutOrangeForm}>
            <path d="M292 243L393 38L481 102L411 243Z" fill="url(#about-orange)"/>
            <path d="M393 38L419 30L507 94L481 102Z" fill="#FFB084"/>
            <path d="M481 102L507 94L437 243L411 243Z" fill="#BC4215"/>
            </g>
            <g className={styles.aboutDarkForm}>
            <path d="M430 243L505 128L554 243Z" fill="#242424"/>
            <path d="M505 128L525 122L574 243L554 243Z" fill="#4B4742"/>
          </g>
          </svg>
          <span className={styles.aboutStageDot}/>
        </div>
        <div className={styles.aboutHeroFoot}><span>Independent thinking</span><span>Sri Lanka / Working internationally</span></div>
      </div>
    </header>
  );
}
