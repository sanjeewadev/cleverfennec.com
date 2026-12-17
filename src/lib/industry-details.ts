import type { Industry } from "./home-content";

type IndustryOverview = {
  audience: string;
  needs: readonly { title: string; description: string }[];
  action: string;
};

export const industryDetails = {
  landscaping: {
    audience: "Landscape designers, hardscape contractors, outdoor-living teams, pool services and property-care businesses.",
    needs: [
      { title: "Show the quality of the work", description: "Use authentic project proof to establish the kind of spaces and services the business delivers." },
      { title: "Explain services and coverage", description: "Make it easy to understand what the business does and where it works." },
      { title: "Make estimates easier to request", description: "Give visitors a practical route to share enough context for the next conversation." },
    ],
    action: "Explore outdoor services",
  },

  dental: {
    audience: "Independent dental practices, clinics and other healthcare practices with public-information website needs.",
    needs: [
      { title: "Introduce the practice", description: "Present the people, place and approach clearly using approved information." },
      { title: "Organise useful information", description: "Structure treatments, first-visit guidance and practical details around visitor questions." },
      { title: "Guide the appropriate next step", description: "Make contact and approved booking routes easy to find without overpromising functionality." },
    ],
    action: "Explore dental & healthcare",
  },
} satisfies Record<Industry["slug"], IndustryOverview>;
