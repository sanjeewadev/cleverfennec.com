"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Arrow } from "@/components/ui/arrow";
import { conceptProjects } from "@/lib/home-content";
import { routes } from "@/lib/site";
import styles from "./work.module.css";

export function WorkHero() {
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = heroRef.current;
    const stage = hero?.querySelector<HTMLElement>(`.${styles.workStage}`);
    const button = hero?.querySelector<HTMLAnchorElement>(`.${styles.workHeroButton}`);
    if (!hero || !stage || !button) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0;
    let lit = false, magnetic = false;
    const clearStage = () => {
      if (!lit) return;
      lit = false;
      stage.removeAttribute("data-lit");
      for (const name of ["--work-x", "--work-y", "--work-rx", "--work-ry", "--light-x", "--light-y"]) stage.style.removeProperty(name);
    };
    const clearButton = () => {
      if (!magnetic) return;
      magnetic = false;
      button.style.removeProperty("--magnet-x");
      button.style.removeProperty("--magnet-y");
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      clearStage();
      clearButton();
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden || hero.querySelector(":focus-visible")) { reset(); return; }
        const rect = stage.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
          const nx = (x - rect.left) / rect.width - .5;
          const ny = (y - rect.top) / rect.height - .5;
          stage.style.setProperty("--work-x", `${nx * 10}px`);
          stage.style.setProperty("--work-y", `${ny * 8}px`);
          stage.style.setProperty("--work-rx", `${-ny * 1.5}deg`);
          stage.style.setProperty("--work-ry", `${nx * 2}deg`);
          stage.style.setProperty("--light-x", `${x - rect.left}px`);
          stage.style.setProperty("--light-y", `${y - rect.top}px`);
          if (!lit) { lit = true; stage.setAttribute("data-lit", "true"); }
        } else clearStage();
        const target = button.getBoundingClientRect();
        const transform = magnetic ? getComputedStyle(button).transform : "none";
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const dx = x - (target.left - (matrix?.m41 ?? 0) + target.width / 2);
        const dy = y - (target.top - (matrix?.m42 ?? 0) + target.height / 2);
        if (Math.abs(dx) < target.width / 2 + 12 && Math.abs(dy) < target.height / 2 + 12 && !button.matches(":focus-visible")) {
          magnetic = true;
          button.style.setProperty("--magnet-x", `${Math.max(-3, Math.min(3, dx * .06))}px`);
          button.style.setProperty("--magnet-y", `${Math.max(-2, Math.min(2, dy * .06))}px`);
        } else clearButton();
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
    <header ref={heroRef} className={styles.workHero}>
      <div className="container">
        <nav className={styles.workBreadcrumb} aria-label="Breadcrumb">
          <Link href={routes.home}>Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Work</span>
        </nav>

        <div className={styles.workHeroIntro}>
          <p className={styles.workKicker}>Independent thinking · Considered design</p>
          <h1 className={styles.workTitle}>Ideas made real.{" "}<span>Designed with purpose.</span></h1>
          <p className={styles.workDescription}>
            A collection of client work and independent concepts exploring design, technology and meaningful digital experiences.
          </p>
          <a href="#selected-work" className={styles.workHeroButton}>
            Explore our work <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className={styles.workStage}>
          <div className={styles.workPreviews}>
            {conceptProjects.map((project) => (
              <a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.workPreview}
                aria-label={`View live demo: ${project.name} (opens in a new tab)`}
              >
                <div className={styles.workPreviewLabel}>
                  <span>{project.name}</span><Arrow diagonal />
                </div>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={750}
                  sizes="(max-width: 600px) 82vw, (max-width: 900px) 40vw, (max-width: 1440px) 38vw, 510px"
                  loading="eager"
                />
              </a>
            ))}
          </div>
          <span className={styles.workAccent} aria-hidden="true" />
        </div>
        <div className={styles.workHeroFoot}>
          <span>Concept highlights — 01–02</span>
          <span>Independent concepts</span>
        </div>
      </div>
    </header>
  );
}
