import type { Industry } from "./home-content";

type IndustryOverview = {
  audience: string;
  needs: readonly { title: string; description: string }[];
  action: string;
};

export const industryDetails = {
  landscaping: {
    audience: "Landscape designers, garden and hardscape contractors, pool maintenance and outdoor living businesses.",
    needs: [
      { title: "Show the quality of your work", description: "Give project imagery, service examples and completed spaces room to speak for themselves." },
      { title: "Explain what you offer", description: "Organise services and coverage so potential customers can quickly see whether you are a fit." },
      { title: "Make estimates easier to request", description: "Give visitors a straightforward way to describe their property and what they need." },
    ],
    action: "Explore outdoor services",
  },
  dental: {
    audience: "Independent dental studios, dental clinics and other healthcare practices with informational website needs.",
    needs: [
      { title: "Introduce the practice", description: "Present the team, environment and approach to care in a clear, welcoming way." },
      { title: "Organise treatment information", description: "Help visitors find services, first-visit guidance and practical practice information." },
      { title: "Guide the next step", description: "Make contact and appointment information easy to find; agree on appropriate booking integrations when needed." },
    ],
    action: "Explore dental & healthcare",
  },
} satisfies Record<Industry["slug"], IndustryOverview>;
