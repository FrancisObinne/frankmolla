import type { MenteeFormValues } from "@/schemas/signup";

export const DEFAULT_WHATSAPP_NUMBER =
  import.meta.env.VITE_WHATSAPP_RECIPIENT_PHONE || "2348076420961";

export const buildWhatsAppUrl = (
  message: string,
  phoneNumber: string = DEFAULT_WHATSAPP_NUMBER
) => {
  const phone = phoneNumber.replace(/[+\s-]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

const formatBrandedHeader = (
  submissionType: "Mentee Application" | "Contact Inquiry",
  timestamp: string
) => [
  "*Rafikiz Mentorship*",
  "_Connect, Learn, and Grow_",
  "━━━━━━━━━━━━━━━━━━━━",
  `*${submissionType}*`,
  "*Source:* Rafikiz Mentorship Website",
  `*Submitted:* ${timestamp}`,
  "━━━━━━━━━━━━━━━━━━━━",
  "",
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
}) => {
  const timestamp = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

  return [
    ...formatBrandedHeader("Contact Inquiry", timestamp),
    `*Name:* ${name.trim() || "Not provided"}`,
    `*Email:* ${email.trim() || "Not provided"}`,
    `*Subject:* ${subject.trim() || "Not provided"}`,
    "",
    "*Message:*",
    message.trim() || "Not provided",
  ].join("\n");
};

const formatValue = (value: string | number | string[] | undefined) => {
  if (Array.isArray(value)) {
    return value.length ? value.join("\n    • ") : "Not provided";
  }
  if (value === undefined || (typeof value === "string" && value.trim() === "")) {
    return "Not provided";
  }
  if (typeof value === "number") {
    return `${value} ${value === 1 ? "year" : "years"}`;
  }
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

export const createWhatsAppApplication = ({
  values,
  recipientPhone = DEFAULT_WHATSAPP_NUMBER,
}: {
  type: "mentee";
  values: MenteeFormValues;
  recipientPhone?: string;
}) => {
  const timestamp = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

  const sections = [
    ...formatBrandedHeader("Mentee Application", timestamp),
    "*Grounding Information*",
    `*Full Name:* ${formatValue(values.fullName)}`,
    `*Email Address:* ${formatValue(values.email)}`,
    `*Role / Title:* ${formatValue(values.roleTitle)}`,
    `*Organization:* ${formatValue(values.organization)}`,
    `*Region of Operation:* ${formatValue(values.regionOfOperation)}`,
    `*Years in Leadership:* ${formatValue(values.yearsInLeadership)}`,
    "",
    "*Areas of Mentorship Interest*",
    `*Areas of Interest:*
    • ${formatValue(values.areasOfInterest)}`,
    `*Other Area:* ${formatValue(values.otherArea)}`,
    "",
    "*Self-Reflection*",
    `*Current Leadership Challenge:* ${formatValue(values.currentChallenge)}`,
    `*Feeling Stretched:* ${formatValue(values.feelingStretched)}`,
    `*Support Needed:* ${formatValue(values.supportNeeded)}`,
    "",
    "*Mentorship Preferences*",
    `*Mentorship Format:* ${formatValue(values.mentorshipFormat)}`,
    `*Preferred Cadence:* ${formatValue(values.cadence)}`,
    `*Preferred Delivery:* ${formatValue(values.delivery)}`,
  ];

  const message = sections.join("\n");
  return {
    message,
    url: buildWhatsAppUrl(message, recipientPhone),
  };
};
