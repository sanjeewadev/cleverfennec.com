import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { routes } from "@/lib/site";
import styles from "./page-shell.module.css";

type Crumb = { label: string; href: string };

export function PageShell({
  label,
  title,
  description,
  parents = [],
  introActions,
  children,
}: {
  label: string;
  title: string;
  description: string;
  parents?: readonly Crumb[];
  introActions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol>
            {[{ label: "Home", href: routes.home }, ...parents].map((crumb) => (
              <li key={crumb.href}>
                <Link href={crumb.href}>{crumb.label}</Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page">{label}</li>
          </ol>
        </nav>
        <header className={styles.intro}>
          <div>
            <p className={`eyebrow ${styles.eyebrow}`}>{label}</p>
            <h1>{title.replace(/\.$/, "")}<span className={styles.period}>.</span></h1>
          </div>
          {introActions ? (
            <div className={styles.introAside}>
              <p className={styles.description}>{description}</p>
              {introActions}
            </div>
          ) : (
            <p className={styles.description}>{description}</p>
          )}
        </header>
        <div className={styles.content}>{children}</div>
      </div>
    </main>
  );
}

export function PageCallout({
  title = "Let's talk about your website.",
  description = "Tell us what your business needs and what you would like to achieve.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className={styles.callout} aria-labelledby="page-callout">
      <div>
        <h2 id="page-callout">{title}</h2>
        <p>{description}</p>
      </div>
      <ButtonLink href={routes.contact}>Discuss your project</ButtonLink>
    </section>
  );
}
