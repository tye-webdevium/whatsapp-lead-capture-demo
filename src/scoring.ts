import { Lead } from "./types.js";

export function quickScore(text: string, lead: Lead): number {
  const lower = text.toLowerCase();
  let score = lead.score;

  if (lower.includes("wordpress") || lower.includes("shopify") || lower.includes("website")) score += 15;
  if (lower.includes("automation") || lower.includes("api") || lower.includes("integration")) score += 20;
  if (lower.includes("hubspot") || lower.includes("salesforce") || lower.includes("crm")) score += 15;
  if (lower.includes("lead") || lower.includes("sales") || lower.includes("revenue")) score += 15;
  if (lower.includes("urgent") || lower.includes("asap") || lower.includes("30 days")) score += 15;
  if (lower.includes("$") || lower.includes("budget") || lower.includes("thousand") || lower.includes("k")) score += 10;

  return Math.min(score, 100);
}
