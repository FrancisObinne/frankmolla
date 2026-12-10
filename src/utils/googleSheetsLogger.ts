import type { MenteeFormValues } from "@/schemas/signup";

export type ContactSubmissionFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type GoogleSheetsSubmission =
  | { type: "mentee"; fields: MenteeFormValues }
  | { type: "contact"; fields: ContactSubmissionFields };

type GoogleSheetsLogResult =
  | { status: "skipped" }
  | { status: "sent" }
  | { status: "failed" };

const sanitizeWebhookUrl = (value: string): string | undefined => {
  const unwrapped = value
    .trim()
    .replace(/^[\s"'`<([{]+|[\s"'`>)}\]]+$/g, "")
    .trim();
  const host = "script.google.com";
  const hostIndex = unwrapped.toLowerCase().indexOf(host);
  if (hostIndex < 0) return undefined;

  const pathAndQuery = unwrapped.slice(hostIndex + host.length);
  const normalizedPathAndQuery = `/${pathAndQuery.replace(/^\/+/, "")}`;

  try {
    const url = new URL(`https://${host}${normalizedPathAndQuery}`);
    if (url.protocol !== "https:" || url.hostname !== host) return undefined;
    if (!/^\/macros\/s\/[^/]+\/exec\/?$/.test(url.pathname)) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
};

const normalizeFields = (fields: object) =>
  Object.fromEntries(
    Object.entries(fields).flatMap(([key, value]) => {
      if (value === undefined || value === null) return [];
      if (typeof value === "string") return [[key, value.trim()]];
      if (Array.isArray(value)) {
        return [[key, value.map((item) => typeof item === "string" ? item.trim() : item)]];
      }
      return [[key, value]];
    }),
  );

export const logSubmissionToGoogleSheets = async (
  payload: GoogleSheetsSubmission,
): Promise<GoogleSheetsLogResult> => {
  const configuredWebhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!configuredWebhookUrl) return { status: "skipped" };

  const webhookUrl = sanitizeWebhookUrl(configuredWebhookUrl);
  if (!webhookUrl) {
    console.warn("Google Sheets logging skipped because the webhook URL is invalid.");
    return { status: "skipped" };
  }

  const { type, fields } = payload;
  const normalizedFields = normalizeFields(fields);
  const body = {
    type,
    source: "Rafikiz Mentorship Website",
    submittedAt: new Date().toISOString(),
    ...normalizedFields,
  };

  try {
    await fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(body),
    });
    return { status: "sent" };
  } catch {
    console.warn("Google Sheets logging failed; continuing with form submission.");
    return { status: "failed" };
  }
};
