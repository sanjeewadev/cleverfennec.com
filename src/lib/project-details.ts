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
    brief: "Terrain is an independent concept for an outdoor services business spanning landscape design, hardscaping, pool care and outdoor living. The design challenge was to bring related services together without turning the site into a catalogue, while giving project imagery enough space to build confidence and keeping the route to an estimate easy to understand.",
    audience: "Homeowners exploring outdoor improvements, comparing services or looking for ongoing property care.",
    scope: ["Website structure & content direction", "Responsive visual design", "Multi-page frontend", "Estimate enquiry prototype"],
    decisions: [
      {
        title: "Let the spaces lead.",
        description: "Large outdoor imagery carries the visual story, supported by subdued greens and a restrained serif accent. The interface gives project examples room to establish the kind of work the concept represents.",
      },
      {
        title: "Make the services easy to compare.",
        description: "Landscape design, hardscaping, pool care and outdoor living have distinct places in the structure. Visitors can move between service information and project examples without losing context.",
      },
      {
        title: "Reduce uncertainty before an enquiry.",
        description: "The process is introduced before contact, and the enquiry prototype asks for the property, services of interest and timing. A visitor can start without already knowing the exact project scope.",
      },
    ],
    journey: {
      title: "From browsing to an estimate enquiry.",
      description: "The enquiry concept turns a vague “contact us” moment into a more useful starting point. Homeowners can describe their property, select service interests, share timing and add context before the intended follow-up conversation.",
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
    takeaway: "Terrain demonstrates a website direction where visual proof, service clarity and a considered enquiry path support the same goal: helping a homeowner understand the offer and know how to begin.",
  },
  "forma-dental-studio": {
    headline: "A calmer way to find the next step.",
    brief: "Forma is an independent concept for a dental practice. A visitor may be comparing treatments, preparing for a first appointment or simply trying to find the right contact route. The design challenge was to organise those practical needs without making the experience feel dense or overly clinical.",
    audience: "New and returning patients exploring treatment information, preparing for a first visit or deciding how to contact a practice.",
    scope: ["Website architecture & content direction", "Responsive visual design", "Treatment and patient information pages", "Visit-planning prototype"],
    decisions: [
      {
        title: "Use a more welcoming visual language.",
        description: "Warm ivory, forest green, rounded photography and a clear editorial hierarchy create a softer tone than a heavily clinical layout. The homepage combines a human introduction with an obvious route to practical visit information.",
      },
      {
        title: "Organise around patient questions.",
        description: "Treatments are grouped into general, cosmetic and restorative dentistry, while first-visit, insurance and patient-resource information has its own structure. The homepage does not have to carry every answer.",
      },
      {
        title: "Make visit planning understandable.",
        description: "The appointment concept guides a visitor through patient type, visit type and preferences before a review step. It demonstrates how interaction can clarify a next step without collecting sensitive medical details.",
      },
    ],
    journey: {
      title: "A visit planner, not a scheduling engine.",
      description: "The three-step concept helps visitors explore preferences, review their choices and find preparation information. Its purpose is to make the path towards a visit easier to understand, while staying clearly separate from real clinical or scheduling infrastructure.",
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
    takeaway: "Forma demonstrates how a practice website can make information feel calmer and more navigable while guiding visitors towards an appropriate next step without pretending the prototype is a live healthcare service.",
  },
} satisfies Record<Project["id"], CaseStudy>;
