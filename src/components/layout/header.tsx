"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { site } from "@/lib/site";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";
import styles from "./header.module.css";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  return (
    <header
      className={styles.header}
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
            #site-navigation { display: flex; flex-direction: column; align-items: stretch; gap: 1.25rem; }
          }
        `}</style>
      </noscript>
      <div className={`container ${styles.inner}`}>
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
          {open ? "Close" : "Menu"}
          <span className={styles.menuIcon} data-open={open} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className={styles.navigation}
          data-open={open}
        >
          <ul className={styles.links}>
            {[{ label: "Home", href: "/" }, ...[...site.navigation].sort((a, b) => (a.label === "Services" ? 0 : a.label === "Work" ? 1 : 2) - (b.label === "Services" ? 0 : b.label === "Work" ? 1 : 2))].map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  aria-current={pathname === href ? "page" : undefined}
                  data-active={pathname === href || (href !== "/" && pathname.startsWith(href + "/"))}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href={site.contact.href} onClick={closeMenu} ariaCurrent={pathname === site.contact.href ? "page" : undefined}>
            {site.contact.label}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
