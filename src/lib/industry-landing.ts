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
    headline: "Websites for businesses that work outdoors",
    introduction: "Show real projects, explain services and coverage clearly, and give potential customers a straightforward way to ask about an estimate.",
    metaTitle: "Web Design for Landscaping & Outdoor Services",
    metaDescription: "Website design and development for landscaping, hardscaping, pool care and outdoor service businesses. Showcase projects, explain services and make estimate enquiries easier.",
    audience: ["Landscape design & build", "Hardscaping & outdoor living", "Pool, lawn & property care"],
    exampleHeading: "Let the work lead.",
    exampleText: "Terrain Outdoor Co. is an independent concept for an outdoor services business. It uses project imagery as proof, gives each service a clear place and leads naturally towards an estimate enquiry.",
    featureHeading: "Turn good work into a clear next step.",
    featureIntro: "Strong project photography matters, but customers also need to understand what you do, where you work and how to begin. The website should connect those pieces instead of treating them separately.",
    features: [
      { title: "Show proof through projects", description: "Present real work with photography, short project context and enough detail to help potential customers recognise the kind of work you do.", examples: "Project stories · Before & after · Galleries" },
      { title: "Make services and coverage clear", description: "Separate core services, explain the type of work involved and make service areas easy to understand before someone enquires.", examples: "Service pages · Areas covered · FAQs" },
      { title: "Make estimate enquiries easier", description: "Give customers a practical way to describe their property, the work they are considering and the best next step for a conversation.", examples: "Enquiry form · Phone · Contact options" },
      { title: "Keep the site current", description: "Plan how new projects, seasonal services and business details will be updated as the portfolio and service mix change.", examples: "Content editing · Mobile usability · Website care" },
    ],
    journeyHeading: "From proof to enquiry.",
    journeyIntro: "A homeowner often wants to see the work before reading every detail. The website can support that behaviour while still giving enough information to decide whether it is worth making contact.",
    journey: [
      { title: "See", description: "Recognise the quality, style and type of outdoor work you deliver." },
      { title: "Understand", description: "Check relevant services, coverage and how you approach the work." },
      { title: "Enquire", description: "Share a few useful project details and ask about the next step." },
    ],
    newSite: "Start with the services you want to sell, the areas you cover and photographs of work you can publish. We shape the pages and enquiry path around that material before development begins.",
    redesign: "Keep the useful content you already have, then improve project presentation, service organisation, mobile usability and the route to an estimate enquiry.",
    questions: [
      { question: "Do I need professional project photos before we start?", answer: "Not necessarily. We can review the photos you already have and identify what is strong enough to publish. Authentic work is usually more useful than unrelated stock imagery, provided you have permission to use it." },
      { question: "Can customers request an estimate online?", answer: "Yes. We can plan an enquiry form or connect an appropriate existing tool, depending on your process. The website can collect useful project context without pretending to provide an instant price or confirmed appointment." },
      { question: "Can the website support local search?", answer: "We can structure service and coverage information, use descriptive page titles and plan search-friendly content foundations. Rankings and enquiry volumes depend on many factors and are not guaranteed." },
    ],
    contactHeading: "Put your next project in view.",
    contactText: "Tell us what outdoor services you offer, where you work, what proof you already have and whether you need a new website or an improvement to the current one.",
  },

  dental: {
    headline: "Websites for practices that put people first",
    introduction: "Create a calm digital introduction to your practice, organise approved treatment and visit information, and make the appropriate contact or booking route easy to find.",
    metaTitle: "Web Design for Dental & Healthcare Practices",
    metaDescription: "Website design and development for dental clinics and independent healthcare practices, with clear practice information, approved treatment content and contact journeys.",
    audience: ["Independent dental practices", "Dental clinics", "Other independent healthcare practices"],
    exampleHeading: "A calmer way into the practice.",
    exampleText: "Forma Dental Studio is an independent concept for a contemporary dental practice. It explores a warm first impression, clearer treatment categories and an understandable route from public information to the next step.",
    featureHeading: "Make the essentials easy to find.",
    featureIntro: "Visitors may arrive with different questions: who you are, what you offer, what a first visit involves or how to contact the practice. The website should organise approved information around those practical needs.",
    features: [
      { title: "Introduce the practice clearly", description: "Present the team, location, environment and approach using real, approved practice information and photography.", examples: "Team · Practice overview · Location" },
      { title: "Organise approved treatment information", description: "Give services and first-visit guidance a readable structure so visitors can find useful public information without wading through one long page.", examples: "Treatment pages · First visit · Accessibility" },
      { title: "Guide the appropriate next step", description: "Make opening hours, phone numbers, contact instructions and approved booking routes easy to locate without implying live availability where none exists.", examples: "Contact details · Booking links · Directions" },
      { title: "Keep public information accurate", description: "Agree on how practice hours, team details and service information will be reviewed and updated as the practice changes.", examples: "Content updates · Mobile usability · Website care" },
    ],
    journeyHeading: "From first impression to next step.",
    journeyIntro: "A public practice website should help visitors orient themselves and find approved information without replacing professional advice, clinical systems or the practice's real booking process.",
    journey: [
      { title: "Orient", description: "Understand the practice, location, services and overall approach." },
      { title: "Prepare", description: "Read approved treatment, first-visit and practical information." },
      { title: "Contact", description: "Use the practice's appropriate enquiry or booking route." },
    ],
    newSite: "Start with the practice identity, approved service information, opening hours, location and real contact process. We shape a clear public-information structure around those essentials.",
    redesign: "Review what visitors need to find, retain accurate approved information and improve navigation, readability, mobile usability and contact pathways.",
    questions: [
      { question: "Can the website connect to our appointment system?", answer: "We can assess the practice's existing provider and scope an approved booking link or integration. Availability, confirmations and patient records remain with the appropriate practice systems." },
      { question: "Who provides treatment and patient information?", answer: "The practice provides and approves its clinical information, service descriptions and images before publication. We organise and present that content; Clever Fennec does not provide medical advice." },
      { question: "Do we need to collect patient data through the website?", answer: "Not necessarily. An informational site can direct visitors to established contact and booking routes without collecting clinical details. Any proposed patient-data feature requires a separate privacy, security and operational review before it is included." },
    ],
    contactHeading: "Make your practice easier to understand.",
    contactText: "Tell us about the practice, the current website and the public information people need to find. A project enquiry to Clever Fennec should not include patient information.",
  },
} satisfies Record<Industry["slug"], IndustryLanding>;
