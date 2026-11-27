/** Senders we have decided not to hear from. Matched on the normalised email address. */
const BLOCKED_EMAILS = ["talltower100@gmail.com"];

export const BLOCKED_MESSAGE = "Thanks for reaching out, but we're not interested. Please don't contact us again.";

/** Lowercases, and for Gmail ignores dots and +tags so trivial variants don't slip past the block. */
export function normalizeEmail(email: string): string {
  const [rawLocal = "", rawDomain = ""] = email.trim().toLowerCase().split("@");
  const domain = rawDomain === "googlemail.com" ? "gmail.com" : rawDomain;
  const local = domain === "gmail.com" ? rawLocal.split("+")[0].replace(/\./g, "") : rawLocal;
  return `${local}@${domain}`;
}

const BLOCKED = new Set(BLOCKED_EMAILS.map(normalizeEmail));

export const isBlockedSender = (email: string) => BLOCKED.has(normalizeEmail(email));
