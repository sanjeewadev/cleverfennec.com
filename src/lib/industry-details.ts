import type { Industry } from "./home-content";

type IndustryOverview = {
  audience: string;
  needs: readonly { title: string }[];
  action: string;
};

export const industryDetails = {
  landscaping: {
    audience: "Landscape designers, hardscape contractors, outdoor-living teams, pool services and property-care businesses.",
    needs: [
      { title: "Show the quality of the work" },
      { title: "Explain services and coverage" },
      { title: "Make estimates easier to request" },
    ],
    action: "Explore outdoor services",
  },

  dental: {
    audience: "Independent dental practices, clinics and other healthcare practices with public-information website needs.",
    needs: [
      { title: "Introduce the practice" },
      { title: "Organise useful information" },
      { title: "Guide the appropriate next step" },
    ],
    action: "Explore dental & healthcare",
  },
} satisfies Record<Industry["slug"], IndustryOverview>;
