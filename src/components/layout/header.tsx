"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Arrow } from "@/components/ui/arrow";
import { nextScrollState, type ScrollMode } from "./scroll-navigation";
import styles from "./header.module.css";

const mobileQuery = "(max-width: 1024px)";

function useScrollMode(pathname: string) {
  // Keep the server-rendered/no-JavaScript header in its original position.
  const [mode, setMode] = useState<ScrollMode>();

  useEffect(() => {
    let frame: number | undefined;
    let state: ReturnType<typeof nextScrollState> = {};

    const update = () => {
      frame = undefined;
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const next = nextScrollState(state, window.scrollY, maxY);
      if (next.mode !== state.mode) setMode(next.mode);
      state = next;
    };

    const schedule = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return mode;
}

function subscribeToMobile(callback: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const getMobileSnapshot = () => window.matchMedia(mobileQuery).matches;
const getServerSnapshot = () => false;

export function Header({ contactEmail, contactHref }: { contactEmail: string; contactHref: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const scrollMode = useScrollMode(pathname);
  // The existing mobile overlay must never disappear while it is open.
  const visibleMode = open && scrollMode === "hidden" ? "floating" : scrollMode;
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const mobile = useSyncExternalStore(subscribeToMobile, getMobileSnapshot, getServerSnapshot);
  const closeMenu = () => {
    if (open && navigation.current?.contains(document.activeElement)) {
      menuButton.current?.focus({ preventScroll: true });
    }
    setOpen(false);
  };

  useEffect(() => {
    const media = window.matchMedia(mobileQuery);
    const reset = () => setOpen(false);
    media.addEventListener("change", reset);
    window.addEventListener("popstate", reset);
    return () => {
      media.removeEventListener("change", reset);
      window.removeEventListener("popstate", reset);
    };
  }, []);

  useEffect(() => {
    if (!open || !mobile) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        if (navigation.current?.contains(document.activeElement)) {
          menuButton.current?.focus({ preventScroll: true });
        }
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, mobile]);

  return (
    <header
      ref={header}
      className={styles.header}
      data-scroll-mode={visibleMode}
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <noscript>
        <style>{`
          @media (max-width: 1024px) {
            header button[aria-controls="site-navigation"] { display: none; }
            header [data-header-inner] { flex-wrap: wrap; }
            #site-navigation { position: static; flex-basis: 100%; max-height: none; visibility: visible; opacity: 1; clip-path: none; pointer-events: auto; box-shadow: none; }
            #site-navigation [data-menu-reveal], #site-navigation > div > a { opacity: 1; transform: none; }
          }
        `}</style>
      </noscript>
      <div className={`container ${styles.inner}`} data-header-inner>
        <Link
          href="/"
          className={styles.wordmark}
          aria-label={site.name + " — Home"}
          onClick={closeMenu}
        >
          <BrandLogo eager />
        </Link>
        <button
          type="button"
          ref={menuButton}
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span className={styles.menuLabel}>
            <span aria-hidden={open} data-visible={!open}>Menu</span>
            <span aria-hidden={!open} data-visible={open}>Close</span>
          </span>
          <span className={styles.menuIcon} data-open={open} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className={styles.navigation}
          ref={navigation}
          data-open={open}
          inert={mobile && !open}
        >
          <div className={`container ${styles.navigationInner}`}>
            <ul className={styles.links}>
              {[{ label: "Home", href: "/" }, ...[...site.navigation].sort((a, b) => (a.label === "Services" ? 0 : a.label === "Work" ? 1 : 2) - (b.label === "Services" ? 0 : b.label === "Work" ? 1 : 2))].map(({ label, href }) => (
                <li key={href} data-menu-reveal>
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={pathname === href ? "page" : undefined}
                    data-active={pathname === href || (href !== "/" && pathname.startsWith(href + "/"))}
                  >
                    {label}
                    <span className={styles.mobileArrow} aria-hidden="true"><Arrow diagonal /></span>
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href={site.contact.href} onClick={closeMenu} ariaCurrent={pathname === site.contact.href ? "page" : undefined}>
              {site.contact.label}
            </ButtonLink>
            <div className={styles.mobileMeta} data-menu-reveal>
              <a href={contactHref} onClick={closeMenu}>{contactEmail}</a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
