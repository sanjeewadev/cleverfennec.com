// Browser-only draft construction. No submission, persistence or network calls.
export const enquiryServices = [
  "Website Design & Development",
  "Search Engine Optimisation",
  "AI & Business Automation",
  "Not sure yet",
] as const;

export const enquiryTimelines = [
  "As soon as practical",
  "Within the next month",
  "Within 1–3 months",
  "Flexible / just exploring",
] as const;

const subject = "Project enquiry — Clever Fennec Studio";

export type EnquiryDetails = {
  name: string;
  email: string;
  business: string;
  website: string;
  service: string;
  timeline: string;
  message: string;
};

export type EnquiryDraft = { subject: string; body: string; href: string };

export function buildEnquiryDraft(contactHref: string, details: EnquiryDetails): EnquiryDraft {
  const lines = [
    "Hi Clever Fennec Studio,",
    "",
    "I'd like to discuss a potential project.",
    "",
    "Name: " + details.name.trim(),
    "Reply email: " + details.email.trim(),
    ...(details.business.trim() ? ["Business: " + details.business.trim()] : []),
    ...(details.website.trim() ? ["Current website: " + details.website.trim()] : []),
    "Interested services: " + details.service,
    ...(details.timeline ? ["Preferred timeline: " + details.timeline] : []),
    "",
    "About the project:",
    details.message.trim(),
    "",
    "Thank you,",
    details.name.trim(),
  ];
  const body = lines.join("\n").replace(/\r\n|\r|\n/g, "\r\n");
  // Recipient and subject are configured/static; form contents are only encoded
  // into the body, not interpreted as mail headers or HTML.
  return { subject, body, href: contactHref + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body) };
}
