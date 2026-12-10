// A public enquiry address. Use the founder's existing public professional
// address until a dedicated studio inbox is configured at build time.
const configuredEmail = process.env.CONTACT_EMAIL?.trim();

if (configuredEmail && !/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(configuredEmail)) {
  throw new Error("CONTACT_EMAIL must be a valid email address.");
}

export const contactEmail = configuredEmail || "hello@sanjeewa.dev";

export const contactHref = `mailto:${encodeURIComponent(contactEmail).replace("%40", "@")}`;
const subject = encodeURIComponent("Project enquiry — Clever Fennec Studio");
const body = encodeURIComponent(
  "Hi Clever Fennec Studio,\r\n\r\n" +
  "Business name:\r\n" +
  "What I need help with:\r\n" +
  "Preferred timeline:\r\n\r\n" +
  "A little more about the project:\r\n"
);

export const enquiryHref = `${contactHref}?subject=${subject}&body=${body}`;
