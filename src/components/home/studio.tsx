"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/site";
import { Arrow } from "@/components/ui/arrow";
import styles from "./studio.module.css";

export function Studio() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const portrait = section.querySelector<HTMLElement>(`.${styles.frame}`);
    const link = section.querySelector<HTMLElement>(`.${styles.studioLink}`);
    const media = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!section.hasAttribute("data-lit")) return;
      section.removeAttribute("data-lit");
      for (const key of ["--light-x", "--light-y", "--portrait-x", "--portrait-y", "--arrow-x", "--arrow-y"]) section.style.removeProperty(key);
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden) { reset(); return; }
        const rect = section.getBoundingClientRect();
        if (!rect.width || !rect.height || x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) { reset(); return; }
        section.style.setProperty("--light-x", `${x - rect.left}px`);
        section.style.setProperty("--light-y", `${y - rect.top}px`);
        section.setAttribute("data-lit", "true");
        const depth = (element: HTMLElement | null, prefix: string, amount: number) => {
          if (!element) return;
          const box = element.getBoundingClientRect();
          const inside = box.width > 0 && box.height > 0 && x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
          section.style.setProperty(`--${prefix}-x`, `${inside ? ((x - box.left) / box.width * 2 - 1) * amount : 0}px`);
          section.style.setProperty(`--${prefix}-y`, `${inside ? ((y - box.top) / box.height * 2 - 1) * amount : 0}px`);
        };
        depth(portrait, "portrait", 5);
        depth(link, "arrow", 3);
      });
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    section.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      section.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return (
    <section
      ref={sectionRef}
      id="about"
      tabIndex={-1}
      className={styles.section}
      aria-labelledby="studio-heading">
      <div className="container">
        <div className={styles.label}>
          <p>03 / Behind the studio</p>
          <span className={styles.dot} aria-hidden="true" />
        </div>
        <div className={styles.layout}>
          <div className={styles.statement}>
            <h2 id="studio-heading">
              Independent by nature.<span>Intentional by design.</span>
            </h2>
            <div className={styles.copy}>
              <p>
                We are an independent, founder-led digital and technology studio
                bringing design, technology and intelligent thinking together.
              </p>
              <p>
                Our approach is simple: understand the problem, challenge the
                unnecessary and create solutions with purpose.
              </p>
            </div>
            <Link className={styles.studioLink} href={routes.about}>
              Meet the studio <Arrow diagonal />
            </Link>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.frame}>
              <Image
                src="/images/founder/sanjeewa-vipula-kumara-new.webp"
                alt="Sanjeewa Vipula Kumara, founder of Clever Fennec Studio"
                fill
                sizes="(max-width: 760px) 85vw, 32vw"
                className={styles.image}
              />
            </div>
            <figcaption>
              <strong>Sanjeewa Vipula Kumara</strong>
              <span>Founder &amp; developer / Clever Fennec Studio</span>
            </figcaption>
          </figure>
        </div>
        <div className={styles.footer}>
          <span>Based in Sri Lanka.</span>
          <span>Working internationally.</span>
        </div>
      </div>
    </section>
  );
}
