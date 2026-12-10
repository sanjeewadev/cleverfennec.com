// Self-initiated concepts, not commissioned client work.
export const selectedProjects = [
  {
    name: "Terrain Outdoor Co.",
    category: "Landscaping & outdoor services",
    description:
      "A multi-page website concept that helps an outdoor services business present its work, explain its services and invite estimate enquiries.",
    image: "/images/work/terrain-outdoor-co.webp",
    imageAlt: "Terrain Outdoor Co. homepage with an outdoor living photograph, serif headline and estimate enquiry button.",
    href: "https://landscaping-hardscaping-pool-maintena.netlify.app/",
    linkLabel: "View live demo",
    tone: "outdoor",
  },
  {
    name: "Forma Dental Studio",
    category: "Healthcare & dentistry",
    description:
      "A calm, contemporary dental website concept built around clear treatment information and an approachable patient journey.",
    image: "/images/work/forma-dental-studio.webp",
    imageAlt: "Forma Dental Studio homepage with an ivory and forest-green editorial layout and a smiling portrait.",
    href: "https://github.com/templates-sanjeewa-dev/template-dental-forma-dental-studio/tree/dev",
    linkLabel: "View project source",
    tone: "dental",
  },
] as const;

export const services = [
  {
    title: "Website design & development",
    description:
      "A new website shaped around your business, your customers and what you want them to do next. We plan, design and build it as one considered experience.",
    scope: ["Website planning", "Responsive design", "Development"],
  },
  {
    title: "Redesign & improvements",
    description:
      "Give an existing website a clearer structure, a more useful experience and a fresh visual direction without starting over unnecessarily.",
    scope: ["Design refresh", "Mobile usability", "Performance & SEO foundations"],
  },
  {
    title: "Website care",
    description:
      "Keep your website useful and up to date after launch. Get practical support for content changes, maintenance and small improvements as your business evolves.",
    scope: ["Content updates", "Maintenance", "Ongoing support"],
  },
] as const;
