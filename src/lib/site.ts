export const routes = {
  home: "/",
  work: "/work",
  services: "/services",
  industries: "/industries",
  about: "/about",
  contact: "/contact",
  process: "/#process",
} as const;

export const projectPath = (id: string) => `${routes.work}/${id}`;
export const industryPath = (slug: string) => `${routes.industries}/${slug}`;

export const site = {
  name: "Clever Fennec Studio",
  description:
    "Clever Fennec Studio is an independent digital & technology studio in Sri Lanka, currently focused on website design, development, improvements and ongoing website care for businesses.",
  navigation: [
    { label: "Work", href: routes.work },
    { label: "Services", href: routes.services },
    { label: "Industries", href: routes.industries },
    { label: "About", href: routes.about },
  ],
  process: { label: "Process", href: routes.process },
  contact: { label: "Let's talk", href: routes.contact },
} as const;
