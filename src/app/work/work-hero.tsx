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
    if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)").matches) return;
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
        <div className={styles.workHeroTop}>
          <nav aria-label="Breadcrumb"><Link href={routes.home}>Home</Link><span aria-hidden="true"> / </span><span aria-current="page">Work</span></nav>
          <span>Selected work — 01–02</span>
        </div>
        <p className={styles.workKicker}>Independent thinking. Considered design.</p>
        <div className={styles.workStage} onPointerMove={move} onPointerLeave={reset}>
          <h1 className={styles.workTitle}><span>Made</span><span>with</span><span>purpose.</span></h1>
          <div className={styles.workPreviews}>
            {selectedProjects.map((project,index)=>(
              <Link key={project.id} href={projectPath(project.id)} className={styles.workPreview} aria-label={`Explore ${project.name} independent concept`}>
                <div className={styles.workPreviewLabel}><span>{String(index+1).padStart(2,"0")} / {project.name}</span><Arrow diagonal /></div>
                <Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 600px) 85vw, (max-width: 900px) 42vw, 32vw" loading="eager" />
              </Link>
            ))}
          </div>
          <span className={styles.workAccent} aria-hidden="true"/>
        </div>
        <div className={styles.workHeroBottom}>
          <p>Exploring what thoughtful design and technology can do for real business needs.</p>
          <a href="#selected-work" className={styles.workHeroButton}>Explore our work <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.workHeroFoot}><span>Design · Development</span><span>Independent concepts</span></div>
      </div>
    </header>
  );
}
