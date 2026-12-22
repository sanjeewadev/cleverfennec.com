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
    "question": "How much does a project cost?",
    "answer": "Every project is different. Pricing depends on your requirements, complexity and scope. We agree on the cost before work begins."
  },
  {
    "question": "How long does a project take?",
    "answer": "Timelines depend on the service and project requirements. We agree on a realistic schedule before starting."
  },
  {
    "question": "Can you improve my existing website?",
    "answer": "Yes. We can review your existing website and recommend improvements or a redesign where appropriate."
  },
  {
    "question": "Can you guarantee Google rankings?",
    "answer": "No. We focus on improving your website’s technical foundation, content and search visibility without promising specific rankings."
  },
  {
    "question": "Can you build a custom WhatsApp AI assistant?",
    "answer": "Yes. We can design assistants around your business requirements, customer enquiries and workflows, subject to platform requirements."
  },
  {
    "question": "Can you integrate AI with my existing systems?",
    "answer": "Depending on your existing tools and their integration capabilities, we can explore suitable automation solutions."
  },
  {
    "question": "Do you work with international businesses?",
    "answer": "Yes. Clever Fennec Studio is based in Sri Lanka and works remotely with businesses internationally."
  },
  {
    "question": "How do we get started?",
    "answer": "Tell us about your business, requirements and goals. We can discuss the right solution together."
  }
] as const;
