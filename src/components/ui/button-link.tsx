import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./arrow";
import styles from "./button-link.module.css";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  onClick,
  ariaCurrent,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  ariaCurrent?: "page";
}) {
  const Component = href.startsWith("/") && !href.startsWith("//") && !href.includes("#") ? Link : "a";
  return (
    <Component
      href={href}
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      aria-current={ariaCurrent}
    >
      {children}
      <Arrow diagonal />
    </Component>
  );
}
