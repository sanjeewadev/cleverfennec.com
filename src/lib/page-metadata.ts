import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(title: string, description: string): Metadata {
  const socialTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    openGraph: { type: "website", siteName: site.name, title: socialTitle, description },
    twitter: { card: "summary", title: socialTitle, description },
  };
}
