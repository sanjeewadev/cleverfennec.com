// All portfolio entries link directly to their live website.
export const workProjects = [
  {
    id: "terrain-outdoor-co",
    name: "Terrain Outdoor Co.",
    category: "Landscaping & outdoor services",
    description:
      "A project-led digital experience designed around outdoor spaces and clear customer journeys.",
    image: "/images/work/terrain-outdoor-co.webp",
    imageAlt: "Terrain Outdoor Co. homepage with an outdoor living photograph, serif headline and estimate enquiry button.",
    secondaryPreview: {
      src: "/images/work/terrain-enquiry-mobile.webp",
      alt: "Terrain mobile contact page excerpt showing the enquiry form fields arranged in a single column.",
      width: 390,
      height: 844,
    },
    homePortraitPreviews: [
      {
        src: "/images/work/terrain-home-portrait.webp",
        alt: "Terrain Outdoor Co. homepage preview with the outdoor living hero and four service introductions.",
        width: 810,
        height: 1350,
      },
      {
        src: "/images/work/terrain-projects-portrait.webp",
        alt: "Terrain Outdoor Co. Projects page preview with the pergola hero and landscape project gallery.",
        width: 810,
        height: 1350,
      },
    ],
    href: "https://landscaping-hardscaping-pool-maintena.netlify.app/",
    linkLabel: "View live demo",
    tone: "outdoor",
    kind: "Independent concept",
    focus: ["Project-led storytelling", "Clear service information", "Estimate enquiry journey"],
  },
  {
    id: "forma-dental-studio",
    name: "Forma Dental Studio",
    category: "Dental & healthcare practices",
    description:
      "A welcoming digital experience focused on clarity, treatment information and patient enquiries.",
    image: "/images/work/forma-dental-studio.webp",
    imageAlt: "Forma Dental Studio homepage with an ivory and forest-green editorial layout and a smiling portrait.",
    secondaryPreview: {
      src: "/images/work/forma-visit-mobile.webp",
      alt: "Forma mobile visit planner excerpt showing the first step and patient type choices.",
      width: 390,
      height: 844,
    },
    href: "https://template-dental-forma-dental-studio.netlify.app/",
    linkLabel: "View live demo",
    tone: "dental",
    kind: "Independent concept",
    focus: ["Clear treatment information", "Practice introduction", "Appointment enquiry journey"],
  },
  {
    id: "jglow-makeup",
    name: "J.GLOW Makeup",
    category: "Beauty & online education",
    description:
      "A premium digital learning experience bringing professional makeup artistry, online course purchases and protected video lessons together in one platform.",
    image: "/images/work/jglow-makeup.webp",
    imageAlt: "J.GLOW Makeup homepage with Janna holding a makeup brush, blush tones and editorial typography.",
    secondaryPreview: {
      src: "/images/work/jglow-lessons-desktop.webp",
      alt: "J.GLOW Makeup lessons catalogue with editorial typography and close-up makeup photography.",
      width: 1200,
      height: 750,
    },
    homePortraitPreviews: [
      {
        src: "/images/work/jglow-home-portrait.webp",
        alt: "J.GLOW Makeup homepage preview with Janna and the three makeup lesson introductions.",
        width: 810,
        height: 1350,
      },
      {
        src: "/images/work/jglow-lessons-portrait.webp",
        alt: "J.GLOW Makeup Lessons page preview with the hero, course catalogue and collection introduction.",
        width: 810,
        height: 1350,
      },
    ],
    href: "https://jglowmakeup.com/",
    linkLabel: "Visit live website",
    tone: "beauty",
    kind: "Client project",
    focus: ["E-commerce", "Online learning", "Protected video delivery"],
  },
] as const;

// Keep the existing display order and concept-only showcases.
export const conceptProjects = [workProjects[0], workProjects[1]] as const;
export const homepageProjects = [workProjects[0], workProjects[2]] as const;

export const services = [
  {
    id: "design-development",
    title: "Website design & development",
    description:
      "Plan, design and build a website around your business, your customers and what you want visitors to do next.",
    scope: ["Website planning", "Responsive design", "Development"],
  },
  {
    id: "redesign",
    title: "Redesign & improvements",
    description:
      "Improve the website you already have with clearer content, better usability and a fresh visual direction where it matters.",
    scope: ["Design refresh", "Mobile usability", "Performance & SEO foundations"],
  },
  {
    id: "website-care",
    title: "Website care",
    description:
      "Keep your website useful after launch with content updates, maintenance and small improvements as your business evolves.",
    scope: ["Content updates", "Maintenance", "Ongoing support"],
  },
] as const;

export const industries = [
  {
    slug: "landscaping",
    name: "Landscaping & outdoor services",
    description:
      "For teams whose best work happens outdoors. Give completed projects the space they deserve, explain services clearly and make estimate enquiries straightforward.",
    focus: ["Project galleries", "Service pages", "Estimate enquiries"],
    project: "terrain-outdoor-co",
    example: "Explore the Terrain concept",
  },
  {
    slug: "dental",
    name: "Dental & healthcare practices",
    description:
      "For independent practices that want to make information easier to find. Introduce the practice, organise treatment information and offer clear routes to contact.",
    focus: ["Treatment information", "Practice introduction", "Appointment enquiries"],
    project: "forma-dental-studio",
    example: "Explore the Forma concept",
  },
] as const;

export const approach = [
  {
    title: "Understand",
    description:
      "We start by getting to know your business, your audience and the problem your website needs to solve.",
  },
  {
    title: "Plan & design",
    description:
      "We agree on scope, content and direction, then shape the layout and visual experience around your goals.",
  },
  {
    title: "Build & refine",
    description:
      "We develop a responsive website, share it for review and refine the details together before it goes live.",
  },
  {
    title: "Launch & care",
    description:
      "We prepare the site for launch, explain how it works and can provide ongoing support when you need it.",
  },
] as const;

export type Project = (typeof workProjects)[number];
export type Industry = (typeof industries)[number];

export function getProject(id: Project["id"]): Project {
  const project = workProjects.find((item) => item.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
}

export function getIndustry(slug: Industry["slug"]): Industry {
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) throw new Error(`Unknown industry: ${slug}`);
  return industry;
}
