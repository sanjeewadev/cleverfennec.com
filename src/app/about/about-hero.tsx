"use client";

import Link from "next/link";
import type { PointerEvent } from "react";
import { routes } from "@/lib/site";
import styles from "./about.module.css";

export function AboutHero() {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--about-x", `${((event.clientX - rect.left) / rect.width - .5) * 16}px`);
    event.currentTarget.style.setProperty("--about-y", `${((event.clientY - rect.top) / rect.height - .5) * 12}px`);
  }
  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--about-x");
    event.currentTarget.style.removeProperty("--about-y");
  }
  return (
    <header className={styles.aboutHero}>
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
        <div className={styles.aboutStage} aria-hidden="true" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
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
