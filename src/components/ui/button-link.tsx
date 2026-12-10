import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./arrow";
import styles from "./button-link.module.css";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
    >
      {children}
      <Arrow diagonal />
    </Link>
  );
}
