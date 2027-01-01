"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { homepageProjects } from "@/lib/home-content";
import { projectPath, routes } from "@/lib/site";
import styles from "./selected-work.module.css";

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const previews = Array.from(section.querySelectorAll<HTMLElement>(`.${styles.preview}`));
    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!active) return;
      active.removeAttribute("data-pointer");
      for (const key of ["--cursor-x", "--cursor-y", "--depth-x", "--depth-y"]) active.style.removeProperty(key);
      active = null;
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      const preview = event.currentTarget as HTMLElement;
      if (active !== preview) { reset(); active = preview; }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active) return;
        const rect = active.getBoundingClientRect();
        if (!media.matches || rect.width < 72 || rect.height < 72) { reset(); return; }
        const px = x - rect.left;
        const py = y - rect.top;
        if (px < 0 || py < 0 || px > rect.width || py > rect.height) { reset(); return; }
        active.style.setProperty("--cursor-x", `${Math.max(38, Math.min(rect.width - 38, px))}px`);
        active.style.setProperty("--cursor-y", `${Math.max(38, Math.min(rect.height - 38, py))}px`);
        active.style.setProperty("--depth-x", `${(Math.max(0, Math.min(1, px / rect.width)) * 2 - 1) * 7}px`);
        active.style.setProperty("--depth-y", `${(Math.max(0, Math.min(1, py / rect.height)) * 2 - 1) * 6}px`);
        active.setAttribute("data-pointer", "true");
      });
    };
    for (const preview of previews) {
      preview.addEventListener("pointermove", move);
      preview.addEventListener("pointerleave", reset);
      preview.addEventListener("pointercancel", reset);
    }
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("scroll", reset, { passive: true });
    return () => {
      reset();
      for (const preview of previews) {
        preview.removeEventListener("pointermove", move);
        preview.removeEventListener("pointerleave", reset);
        preview.removeEventListener("pointercancel", reset);
      }
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
      window.removeEventListener("scroll", reset);
    };
  }, []);
  return (
    <section ref={sectionRef} id="work" tabIndex={-1} className={styles.section} aria-labelledby="work-heading">
      <p className={styles.eyebrow}>02 / Selected work</p>
      <div className={styles.intro}>
        <h2 id="work-heading">Ideas made real.<span>Designed with purpose.</span></h2>
        <p>A selection of client work and independent concepts exploring thoughtful design, technology and meaningful digital experiences.</p>
      </div>
      <div className={styles.gallery}>
        {homepageProjects.map((project, index) => {
          const client = project.kind === "Client project";
          return (
            <article key={project.id} id={project.id} tabIndex={-1} className={styles.project}>
              <Link href={client ? project.href : projectPath(project.id)} target={client ? "_blank" : undefined} rel={client ? "noopener noreferrer" : undefined} className={styles.projectLink} aria-label={client ? `Visit ${project.name} website (opens in a new tab)` : `View project: ${project.name} — independent concept`}>
                <div className={`${styles.preview} ${styles[project.tone]}${client ? ` ${styles.portraitPreview}` : ""}`}>
                  {client ? (
                    <div className={styles.portraitPair}>
                      {project.homePortraitPreviews.map((preview) => (
                        <Image key={preview.src} src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} sizes="(max-width: 760px) 38vw, (max-width: 1600px) 19vw, 340px" className={styles.image} />
                      ))}
                    </div>
                  ) : (
                    <Image src={project.image} alt={project.imageAlt} width={1200} height={750} sizes="(max-width: 760px) 90vw, (max-width: 1440px) 42vw, 600px" className={styles.image} />
                  )}
                  <span className={styles.projectCursor} aria-hidden="true">{client ? "Visit" : "Explore"}<br />{client ? "website" : "project"}</span>
                </div>
                <div className={styles.details}>
                  <div>
                    <h3>{project.name}</h3>
                    <p>{client ? project.serviceLabel : "Website Design & Development"}</p>
                  </div>
                  <span className={styles.arrow}><Arrow diagonal /></span>
                </div>
                <p className={styles.caption}>{String(index + 1).padStart(2, "0")} / {project.kind}</p>
              </Link>
            </article>
          );
        })}
      </div>
      <div className={styles.footer}>
        <Link href={routes.work} className={styles.cta}>Explore all projects <Arrow diagonal /></Link>
      </div>
    </section>
  );
}
