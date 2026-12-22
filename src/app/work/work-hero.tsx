"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import { Arrow } from "@/components/ui/arrow";
import { selectedProjects } from "@/lib/home-content";
import { projectPath, routes } from "@/lib/site";
import styles from "./work.module.css";

export function WorkHero() {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)").matches
    ) return;

    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--work-x", `${((event.clientX - rect.left) / rect.width - .5) * 14}px`);
    event.currentTarget.style.setProperty("--work-y", `${((event.clientY - rect.top) / rect.height - .5) * 14}px`);
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--work-x");
    event.currentTarget.style.removeProperty("--work-y");
  }

  return (
    <header className={styles.workHero}>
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
            A collection of independent projects exploring design, technology and meaningful digital experiences.
          </p>
          <a href="#selected-work" className={styles.workHeroButton}>
            Explore our work <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div
          className={styles.workStage}
          onPointerMove={move}
          onPointerLeave={reset}
          onPointerCancel={reset}
        >
          <div className={styles.workPreviews}>
            {selectedProjects.map((project) => (
              <Link
                key={project.id}
                href={projectPath(project.id)}
                className={styles.workPreview}
                aria-label={`Explore ${project.name} independent concept`}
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
              </Link>
            ))}
          </div>
          <span className={styles.workAccent} aria-hidden="true" />
        </div>
        <div className={styles.workHeroFoot}>
          <span>Selected work — 01–02</span>
          <span>Independent concepts</span>
        </div>
      </div>
    </header>
  );
}
