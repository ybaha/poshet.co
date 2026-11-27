import { BLOCKED_MESSAGE, isBlockedSender } from "@/lib/blocked-senders";
import type { FormResult } from "@/lib/form-validation";
import { sendTelegramMessage } from "@/lib/sendTelegramMessage";

const EXCERPT_LENGTH = 300;

/**
 * Rejects submissions from blocked senders and tells the studio on Telegram that they tried.
 * Returns null when the sender is fine and the submission should go through.
 */
export async function screenBlockedSender(
  kind: string,
  sender: { name: string; email: string; company?: string; message: string }
): Promise<FormResult | null> {
  if (!isBlockedSender(sender.email)) return null;

  const lines = [
    "Blocked sender tried to contact you (rejected, shown the not-interested pop-up)",
    `Form: ${kind}`,
    `From: ${sender.name}`,
    `Email: ${sender.email}`,
  ];
  if (sender.company) lines.push(`Company: ${sender.company}`);
  lines.push("", sender.message.slice(0, EXCERPT_LENGTH));
  await sendTelegramMessage(lines.join("\n"));

  return { ok: false, error: BLOCKED_MESSAGE, blocked: true };
}
