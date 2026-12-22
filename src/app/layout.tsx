import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { site } from "@/lib/site";
import { contactEmail, contactHref } from "@/lib/contact";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: site.name + " — Independent digital & technology studio",
    template: "%s | " + site.name,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name + " — Independent digital & technology studio",
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: site.name + " — Independent digital studio",
    description: site.description,
  },
  // Remove before the public launch, once content and contact details are ready.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`} data-scroll-behavior="smooth">
      <body id="top" tabIndex={-1}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header contactEmail={contactEmail} contactHref={contactHref} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
