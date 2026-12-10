import type { MenteeFormValues } from "@/schemas/signup";

export const BRAND_NAME = "RAFIKIZ MENTORSHIP";
export const BRAND_TAGLINE = "Connect • Learn • Grow";
export const WEBSITE_SOURCE_LABEL = "Rafikiz Mentorship Website";

export const DEFAULT_WHATSAPP_NUMBER = "254726777666";

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const formatTimestamp = () =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

export const buildBrandedHeader = (submissionTitle: string) => [
  `✦ *${BRAND_NAME}* ✦`,
  `_${BRAND_TAGLINE}_`,
  "━━━━━━━━━━━━━━━━━━━━",
  `*${submissionTitle}*`,
  `*Source:* ${WEBSITE_SOURCE_LABEL}`,
  `*Submitted:* ${formatTimestamp()}`,
  "━━━━━━━━━━━━━━━━━━━━",
  "",
];

export const buildBrandedFooter = () => [
  "━━━━━━━━━━━━━━━━━━━━",
  "_Submitted directly from the Rafikiz Mentorship Website_",
];

export const formatContactMessageForWhatsApp = ({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) =>
  [
    ...buildBrandedHeader("New Contact Inquiry"),
    "*Sender Details*",
    `*Name:* ${name.trim() || "Not provided"}`,
    `*Email:* ${email.trim() || "Not provided"}`,
    `*Subject:* ${subject.trim() || "Not provided"}`,
    "",
    "*Message*",
    message.trim() || "Not provided",
    "",
    ...buildBrandedFooter(),
  ].join("\n");

const formatValue = (value: string | number | string[] | undefined) => {
  if (Array.isArray(value)) {
    return value.length ? value.join("\n  • ") : "Not provided";
  }
  if (value === undefined || (typeof value === "string" && value.trim() === "")) {
    return "Not provided";
  }
  if (typeof value === "number") {
    return `${value} ${value === 1 ? "year" : "years"}`;
  }
  const optionLabels: Record<string, string> = {
    "one-on-one": "One-on-one",
    "small-group": "Small group (up to 12)",
    hybrid: "Hybrid",
    "talk-team": "Talk or team session (larger group)",
    "bi-weekly": "Bi-weekly",
    "in-person": "In person",
  };
  if (optionLabels[value]) return optionLabels[value];
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

const formatSelectedAreas = (values: string[]) =>
  values.length
    ? values.map((area) => `  • ${area}`).join("\n")
    : "  • Not provided";

export const createWhatsAppApplication = ({
  values,
}: {
  type: "mentee";
  values: MenteeFormValues;
}) => {
  const sections = [
    ...buildBrandedHeader("New Mentee Application"),
    "*1. Grounding Information*",
    `*Full Name:* ${formatValue(values.fullName)}`,
    `*Email Address:* ${formatValue(values.email)}`,
    `*Mobile number (with WhatsApp):* ${formatValue(values.mobileNumber)}`,
    `*Role / Title:* ${formatValue(values.roleTitle)}`,
    `*Organisation:* ${formatValue(values.organization)}`,
    `*Region:* ${formatValue(values.regionOfOperation)}`,
    `*Years of experience:* ${formatValue(values.yearsInLeadership)}`,
    "",
    "*2. Areas of Mentorship Interest*",
    "*Selected Areas:*",
    formatSelectedAreas(values.areasOfInterest),
    "",
    "*3. Self-Reflection*",
    `*Current Leadership Challenge:* ${formatValue(values.currentChallenge)}`,
    `*Feeling Stretched:* ${formatValue(values.feelingStretched)}`,
    `*Support Needed:* ${formatValue(values.supportNeeded)}`,
    "",
    "*4. Mentorship Preferences*",
    `*Preferred format:* ${formatValue(values.mentorshipFormat)}`,
    `*Group size:* ${formatValue(values.groupSize)}`,
    `*Preferred cadence:* ${formatValue(values.cadence)}`,
    `*Preferred delivery:* ${formatValue(values.delivery)}`,
    `*How did you hear about us?:* ${formatValue(values.howDidYouHear)}`,
    `*Consent:* ${values.consent ? "Yes" : "No"}`,
    "",
    ...buildBrandedFooter(),
  ];

  const message = sections.join("\n");
  return {
    message,
    url: buildWhatsAppUrl(message),
  };
};
