import type { Industry } from "./home-content";

type Feature = { title: string; description: string; examples: string };
type Question = { question: string; answer: string };

type IndustryLanding = {
  headline: string;
  introduction: string;
  metaTitle: string;
  metaDescription: string;
  audience: readonly string[];
  exampleHeading: string;
  exampleText: string;
  featureHeading: string;
  featureIntro: string;
  features: readonly Feature[];
  journeyHeading: string;
  journeyIntro: string;
  journey: readonly { title: string; description: string }[];
  redesign: string;
  newSite: string;
  questions: readonly Question[];
  contactHeading: string;
  contactText: string;
};

export const industryLandings = {
  landscaping: {
    headline: "Websites for businesses that build outdoors",
    introduction: "From landscape design to property care, help customers see the quality of your work, understand what you offer and know how to get an estimate.",
    metaTitle: "Web Design for Landscaping & Outdoor Services",
    metaDescription: "Website design and development for landscaping, hardscaping, pool care and outdoor service businesses. Showcase projects and make estimate enquiries easier.",
    audience: ["Landscape & garden design", "Hardscaping & outdoor living", "Pool & property maintenance"],
    exampleHeading: "Good work deserves to be seen.",
    exampleText: "Terrain Outdoor Co. is our independent concept for an outdoor services business. A project-led design brings together services, outdoor imagery and a clear route to an estimate.",
    featureHeading: "Make it easy to choose your business.",
    featureIntro: "A potential customer needs more than attractive photos. Give them enough information to understand your work, decide whether you are a fit and start a conversation.",
    features: [
      { title: "Project galleries", description: "Present your real work with photography, project context and details about the spaces you create.", examples: "Project stories · Before & after · Galleries" },
      { title: "Clear service information", description: "Separate your core services and explain what each involves, where you work and who you help.", examples: "Service pages · Areas covered · FAQs" },
      { title: "An estimate enquiry journey", description: "Give customers a simple way to describe their property, the work they want and a suitable time to talk.", examples: "Enquiry form · Phone · Contact options" },
      { title: "A site you can keep current", description: "Plan how new projects, seasonal services and contact details will be updated, with ongoing support or editing access where appropriate.", examples: "Content editing · Mobile usability · Website care" },
    ],
    journeyHeading: "From inspiration to an enquiry.",
    journeyIntro: "Think about what a homeowner needs at each stage. We use that journey to plan your pages and calls to action.",
    journey: [
      { title: "Discover", description: "See your style, services and areas of coverage." },
      { title: "Explore", description: "Browse relevant projects and understand your approach." },
      { title: "Enquire", description: "Share a few project details and ask about next steps." },
    ],
    newSite: "Start with your service list, the areas you cover and photographs of work you can share. We'll agree on the right pages and enquiry path before building.",
    redesign: "Keep the useful content you already have, improve the way projects and services are organised, and make the next step clearer on mobile.",
    questions: [
      { question: "Do I need professional project photos before we start?", answer: "Not necessarily. We can review the photos you already have and identify what will be useful. For a public site, use images you have permission to publish; authentic work is more useful than unrelated stock photography." },
      { question: "Can customers request an estimate online?", answer: "Yes, we can plan an enquiry form or connect an appropriate existing tool, depending on your needs. The enquiry can collect basic project details without promising an instant price or confirmed appointment." },
      { question: "Can the website support local search?", answer: "We can structure service and coverage information, use descriptive page titles and plan search-friendly content. Search rankings and enquiry volumes depend on many factors and are not guaranteed." },
    ],
    contactHeading: "Put your next project in view.",
    contactText: "Tell us what outdoor services you offer, where you work and whether you need a new website or an improvement to your existing one.",
  },
  dental: {
    headline: "Websites for practices that put people first",
    introduction: "Create a welcoming digital introduction to your practice, organise useful treatment and visit information, and make it easy for patients to find the right way to contact you.",
    metaTitle: "Web Design for Dental & Healthcare Practices",
    metaDescription: "Website design and development for dental clinics and independent healthcare practices, with clear treatment information, practice introductions and contact journeys.",
    audience: ["Independent dental studios", "Dental clinics", "Other independent healthcare practices"],
    exampleHeading: "A clearer first impression.",
    exampleText: "Forma Dental Studio is our independent concept for a contemporary dental practice. It explores a warm visual identity, clear treatment categories and a thoughtful first-visit experience.",
    featureHeading: "Help people find what matters.",
    featureIntro: "People may arrive with different questions: what you offer, what to expect, or how to reach you. Structure the website around those practical information needs.",
    features: [
      { title: "A welcoming practice introduction", description: "Introduce your team, location and approach using real, approved practice information and photographs.", examples: "Team · Practice overview · Location" },
      { title: "Treatment and visit information", description: "Organise practice-approved services and first-visit guidance into readable pages that make information easier to find.", examples: "Treatment pages · First visit · Accessibility" },
      { title: "Clear contact and booking pathways", description: "Make opening hours, phone numbers and appointment instructions easy to find. Where appropriate, link to a practice-approved booking system.", examples: "Contact details · Booking links · Directions" },
      { title: "Content that stays useful", description: "Agree on how practice hours, team details and service information are reviewed and updated as the practice changes.", examples: "Content updates · Mobile usability · Website care" },
    ],
    journeyHeading: "From first questions to next steps.",
    journeyIntro: "Plan a public information website around the questions new and returning patients bring, without replacing professional advice or the practice's booking process.",
    journey: [
      { title: "Find", description: "Understand the practice, its services and location." },
      { title: "Prepare", description: "Read approved visit and treatment information." },
      { title: "Contact", description: "Find the practice's appropriate enquiry or booking route." },
    ],
    newSite: "Start with your practice identity, approved service information, opening hours and contact process. We'll shape a clear website structure around them.",
    redesign: "Review what patients need to find, retain accurate approved information and improve the navigation, reading experience and contact routes.",
    questions: [
      { question: "Can the website connect to our appointment system?", answer: "We can assess the practice's existing provider and scope an approved booking link or integration. Booking availability, confirmations and patient records remain with the appropriate practice systems." },
      { question: "Who provides treatment and patient information?", answer: "The practice provides and approves its clinical information, service descriptions and images before publication. We organise and present that content; we do not provide medical advice." },
      { question: "Do we need to collect patient data through the website?", answer: "An informational site can direct visitors to your established contact and booking routes without collecting clinical details. Any proposed patient-data feature requires a separate privacy, security and operational review before it is included." },
    ],
    contactHeading: "Make your practice easier to find and understand.",
    contactText: "Tell us about your practice, current website and public information needs. A project enquiry does not need to include any patient information.",
  },
} satisfies Record<Industry["slug"], IndustryLanding>;
