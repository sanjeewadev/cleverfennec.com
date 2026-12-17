import { services } from "./home-content";

type ServiceId = (typeof services)[number]["id"];

type ServiceDetails = {
  short: string;
  situation: string;
  fit: string;
  introduction: string;
  deliverables: readonly { title: string; description: string }[];
  result: string;
};

export const serviceDetails = {
  "design-development": {
    short: "Build something new",
    situation: "You need a website that reflects your business and gives visitors a clear next step.",
    fit: "New businesses, growing teams and established businesses that need a website built around where they are now.",
    introduction:
      "A new website starts with a practical question: what should visitors be able to understand or do? We shape the structure, content, design and development around that answer instead of starting with a generic template.",
    deliverables: [
      { title: "Structure & content planning", description: "Agree on the pages, navigation, messages and enquiry routes your business needs." },
      { title: "Visual & responsive design", description: "Create a visual direction that fits your brand and works across phones, tablets and desktops." },
      { title: "Website development", description: "Build the agreed pages, interactions and enquiry routes, with content editing where the project needs it." },
      { title: "Launch preparation", description: "Review responsiveness, accessibility and search foundations, then help connect the agreed domain and hosting setup." },
    ],
    result: "A clear, purposeful website that explains your business well and gives visitors a sensible next step.",
  },
  redesign: {
    short: "Make it work better",
    situation: "Your current website is no longer doing its job as well as it should.",
    fit: "Businesses with an existing site that feels dated, is difficult to use or no longer reflects what they offer.",
    introduction:
      "Not every website needs to be rebuilt. We review what is already there, identify what is worth keeping and decide whether focused improvements or a broader redesign makes more sense.",
    deliverables: [
      { title: "Website review", description: "Review key pages, navigation, mobile experience and the problems you have already noticed." },
      { title: "Content & design refresh", description: "Refine visual hierarchy, service information and important pages so the essentials are easier to find." },
      { title: "Usability & performance", description: "Address agreed mobile layout, image, accessibility and loading issues." },
      { title: "Careful transition", description: "Plan changes to existing URLs and content, including redirects where appropriate, before publishing." },
    ],
    result: "A more useful website, with changes prioritised around real problems rather than redesign for its own sake.",
  },
  "website-care": {
    short: "Keep it useful",
    situation: "Your website needs reliable attention after launch.",
    fit: "Businesses that want a clear point of contact for agreed website updates, maintenance and small improvements.",
    introduction:
      "A website is rarely finished forever. As your business changes, its pages need to stay accurate and useful. We agree on a practical support scope that matches the site and the work it actually needs.",
    deliverables: [
      { title: "Content updates", description: "Update agreed service information, images, business details and other existing content." },
      { title: "Routine maintenance", description: "Review relevant software updates and backups where the hosting setup allows." },
      { title: "Small improvements", description: "Handle agreed usability fixes and incremental design or development changes." },
      { title: "Ongoing support", description: "Agree on the contact process, availability and what falls within or outside the support scope." },
    ],
    result: "A practical care arrangement with clear expectations, rather than an unclear promise of unlimited support.",
  },
} satisfies Record<ServiceId, ServiceDetails>;

export const serviceQuestions = [
  {
    question: "How much will my website cost?",
    answer: "It depends on the number of pages, content, functionality and how much work is involved. Share what you need and we can discuss the scope and provide a proposal before you commit. Hosting, domain and third-party costs are identified separately where applicable.",
  },
  {
    question: "How long does a project take?",
    answer: "The timeline depends on the scope, the readiness of your content and the review process. We agree on a realistic schedule before development begins rather than promising the same timeline for every website.",
  },
  {
    question: "Can you improve my existing website without rebuilding it?",
    answer: "Often, yes. We first review your current site and its technology to determine what can be improved safely. A rebuild is only considered if the existing setup makes smaller changes impractical.",
  },
  {
    question: "Will I be able to update the website myself?",
    answer: "If you need to manage pages or content yourself, we can discuss a suitable content management setup as part of the project. Not every site needs a dashboard. We agree on access, handover and any ongoing support before the project starts.",
  },
  {
    question: "Can you help with the domain, hosting and website care?",
    answer: "We can help you choose and configure a suitable setup. We recommend keeping your domain and important service accounts under your own ownership. Website care is scoped separately so you know what is included after launch.",
  },
  {
    question: "Do you work with businesses outside Sri Lanka?",
    answer: "Yes. Clever Fennec Studio is based in Sri Lanka and offers remote collaboration. We agree on communication, working hours and project milestones with each business.",
  },
] as const;
