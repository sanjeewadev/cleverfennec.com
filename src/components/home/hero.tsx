"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/site";
import { getProject } from "@/lib/home-content";
import { Arrow } from "@/components/ui/arrow";
import styles from "./hero.module.css";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const stage = root.querySelector<HTMLElement>('[data-hero-stage]');
    const buttons = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-magnet]'));
    let frame = 0;
    let point: PointerEvent | undefined;
    const reset = () => {
      cancelAnimationFrame(frame); frame = 0; point = undefined;
      stage?.removeAttribute('data-pointer-active');
      for (const name of ['--cursor-x', '--cursor-y', '--art-x', '--art-y']) stage?.style.removeProperty(name);
      buttons.forEach(button => { button.style.removeProperty('--magnet-x'); button.style.removeProperty('--magnet-y'); });
    };
    const update = () => {
      frame = 0;
      if (!point || !media.matches) return;
      const { clientX: x, clientY: y } = point;
      const target = document.elementFromPoint(x, y);
      const activeButton = buttons.find(button => button.contains(target));
      for (const button of buttons) {
        if (button !== activeButton) {
          button.style.removeProperty('--magnet-x');
          button.style.removeProperty('--magnet-y');
          continue;
        }
        const rect = button.getBoundingClientRect();
        const active = true;
        button.style.setProperty('--magnet-x', active ? `${Math.max(-5, Math.min(5, (x - rect.left - rect.width / 2) * .12))}px` : '0px');
        button.style.setProperty('--magnet-y', active ? `${Math.max(-3, Math.min(3, (y - rect.top - rect.height / 2) * .12))}px` : '0px');
      }
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const active = stage.contains(target) && !!target?.closest('a');
      if (!active || !rect.width || !rect.height) { stage.removeAttribute('data-pointer-active'); return; }
      const px = (x - rect.left) / rect.width;
      const py = (y - rect.top) / rect.height;
      stage.style.setProperty('--cursor-x', `${Math.max(0, Math.min(1, px)) * 100}%`);
      stage.style.setProperty('--cursor-y', `${Math.max(0, Math.min(1, py)) * 100}%`);
      stage.style.setProperty('--art-x', `${(px - .5) * 4}px`);
      stage.style.setProperty('--art-y', `${(py - .5) * 4}px`);
      stage.dataset.pointerActive = 'true';
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== 'mouse') { reset(); return; }
      point = event;
      if (!frame) frame = requestAnimationFrame(update);
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', reset);
    root.addEventListener('focusin', reset);
    root.addEventListener('pointercancel', reset);
    window.addEventListener('blur', reset);
    window.addEventListener('resize', reset);
    window.addEventListener('scroll', reset, { passive: true });
    media.addEventListener('change', reset);
    return () => {
      reset();
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', reset);
      root.removeEventListener('focusin', reset);
      root.removeEventListener('pointercancel', reset);
      window.removeEventListener('blur', reset);
      window.removeEventListener('resize', reset);
      window.removeEventListener('scroll', reset);
      media.removeEventListener('change', reset);
    };
  }, []);
  const terrain = getProject("terrain-outdoor-co");
  const forma = getProject("forma-dental-studio");
  const mobile = terrain.secondaryPreview;

  return (
    <section ref={heroRef} className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.intro}>
        <p className={styles.kicker}>Independent digital studio</p>
        <h1 id="hero-heading" className={styles.heading}>
          <span>Thoughtful by design.</span>{" "}
          <span>Clever by nature.</span>
        </h1>
        <p className={styles.description}>
          We design, build and improve websites for businesses that value quality, clarity and purpose.
        </p>
        <div className={styles.actions}>
          <Link data-hero-magnet className={styles.primary} href={routes.work}>Explore our work <Arrow /></Link>
          <Link data-hero-magnet className={styles.secondary} href={routes.contact}>Discuss your project <Arrow /></Link>
        </div>
      </div>
      <figure className={styles.showcase}>
        <div data-hero-stage className={styles.stage}>
          <div className={styles.sculpture} aria-hidden="true" />
          <a className={styles.backScreen} href={forma.href} target="_blank" rel="noopener noreferrer" aria-label="Explore Forma Dental Studio concept (opens in a new tab)">
            <Image src={forma.image} alt={forma.imageAlt} fill sizes="(max-width: 600px) 35vw, 36vw" />
          </a>
          <a className={styles.desktop} href={terrain.href} target="_blank" rel="noopener noreferrer" aria-label="Explore Terrain Outdoor Co. concept (opens in a new tab)">
            <div className={styles.browserBar} aria-hidden="true"><i/><i/><i/><span>Terrain Outdoor Co.</span></div>
            <div className={styles.screen}>
              <Image src={terrain.image} alt={terrain.imageAlt} fill sizes="(max-width: 600px) 72vw, 60vw" />
            </div>
          </a>
          <a className={styles.phone} href={terrain.href} target="_blank" rel="noopener noreferrer" aria-label="Explore Terrain responsive design (opens in a new tab)">
            <Image src={mobile.src} alt={mobile.alt} fill sizes="(max-width: 600px) 19vw, 14vw" />
          </a>
        </div>
        <figcaption className={styles.caption}><span>Selected work / Independent studio concepts</span><span>Desktop &amp; mobile experiences</span></figcaption>
      </figure>
      <div className={styles.detail}>
        <p>Build <span aria-hidden="true">/</span> Improve <span aria-hidden="true">/</span> Care</p>
        <p>Based in Sri Lanka <span aria-hidden="true">·</span> Working internationally</p>
      </div>
    </section>
  );
}
