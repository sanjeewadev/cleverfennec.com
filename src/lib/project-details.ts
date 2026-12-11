import type { Project } from "./home-content";

type Decision = { title: string; description: string };
type Capture = { src: string; alt: string; width: number; height: number };
type CaseStudy = {
  headline: string;
  brief: string;
  audience: string;
  scope: readonly string[];
  decisions: readonly Decision[];
  journey: {
    title: string;
    description: string;
    limitation: string;
    desktop: Capture;
    mobile: Capture;
  };
  takeaway: string;
};

export const projectDetails = {
  "terrain-outdoor-co": {
    headline: "Showing the work. Making the next step clear.",
    brief: "Terrain explores a website for an outdoor services business offering landscape design, hardscaping, pool care and outdoor living. The challenge was to bring related services together without making the site feel like a catalogue, while giving property owners a clear route to an estimate enquiry.",
    audience: "Homeowners exploring outdoor improvements, comparing services or looking for ongoing property care.",
    scope: ["Website structure & content direction", "Responsive visual design", "Multi-page frontend", "Estimate enquiry prototype"],
    decisions: [
      {
        title: "Let the spaces lead.",
        description: "Large outdoor imagery, subdued greens and a serif accent set the visual direction. Example projects give visitors a feel for the kinds of spaces the business could help create.",
      },
      {
        title: "Make the services easy to compare.",
        description: "Landscape design, hardscaping, pool care and outdoor living have distinct service sections. A dedicated services page and project gallery let visitors move between what the business offers and examples of the work.",
      },
      {
        title: "Reduce uncertainty before an enquiry.",
        description: "The homepage introduces the working process, while the contact page asks about the property, services of interest and timing. Visitors do not have to know the exact project scope before getting started.",
      },
    ],
    journey: {
      title: "From browsing to an estimate enquiry.",
      description: "The contact concept gives homeowners a structured way to describe their property and preferences. The form includes service interests, timing and a message, with a clear explanation of the intended next steps.",
      limitation: "The estimate form is a frontend demonstration only: it does not deliver enquiries or connect to a CRM.",
      desktop: {
        src: "/images/work/terrain-enquiry-desktop.webp",
        alt: "Terrain contact page desktop excerpt showing the project enquiry form, including service interests, timing and the sample contact information panel.",
        width: 1200, height: 917,
      },
      mobile: {
        src: "/images/work/terrain-enquiry-mobile.webp",
        alt: "Terrain mobile contact page excerpt showing the enquiry form fields arranged in a single column.",
        width: 390, height: 844,
      },
    },
    takeaway: "The concept shows how visual credibility, a clear service structure and a considered enquiry flow can work together for an outdoor services website.",
  },
  "forma-dental-studio": {
    headline: "A calmer way to find the next step.",
    brief: "Forma explores a website for an independent dental practice. Visitors may be comparing treatments, unfamiliar with a first appointment, or simply looking for contact information. The design puts those practical questions at the centre of the experience.",
    audience: "New and returning patients exploring treatment information, preparing for a first visit or deciding how to contact a practice.",
    scope: ["Website architecture & content direction", "Responsive visual design", "Treatment and patient information pages", "Visit-planning prototype"],
    decisions: [
      {
        title: "A welcoming visual language.",
        description: "Warm ivory, forest green, rounded photography and a clear editorial type hierarchy create a calmer tone than a heavily clinical layout. The homepage pairs a human portrait with an obvious route to visit information.",
      },
      {
        title: "Organise information around patient needs.",
        description: "Treatments are grouped into general, cosmetic and restorative dentistry. Separate first-visit, insurance and patient resource pages help visitors find relevant information without placing every detail on the homepage.",
      },
      {
        title: "Make visit planning understandable.",
        description: "The appointment concept guides visitors through patient type, visit type and a preferences review. First-visit information and urgent-care guidance remain separate from routine visit planning.",
      },
    ],
    journey: {
      title: "A visit planner, not a scheduling engine.",
      description: "A three-step interface helps visitors explore their preferences, review their choices and find preparation information. The experience demonstrates a possible interaction without asking for sensitive medical details.",
      limitation: "This is a demo visit planner, not live booking. No appointment is requested or confirmed, and no patient records are collected.",
      desktop: {
        src: "/images/work/forma-visit-desktop.webp",
        alt: "Forma dental appointment page desktop excerpt showing the three-step visit planner and patient type choices.",
        width: 1200, height: 917,
      },
      mobile: {
        src: "/images/work/forma-visit-mobile.webp",
        alt: "Forma mobile visit planner excerpt showing the first step and patient type choices.",
        width: 390, height: 844,
      },
    },
    takeaway: "The concept demonstrates how a practice website can organise information and guide visitors towards the appropriate next step, while keeping the prototype distinct from real clinical or booking services.",
  },
} satisfies Record<Project["id"], CaseStudy>;
