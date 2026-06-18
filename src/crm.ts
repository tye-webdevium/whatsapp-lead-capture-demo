import { config } from "./config.js";
import { Lead } from "./types.js";

export async function sendLeadToCrm(lead: Lead): Promise<void> {
  if (!config.CRM_WEBHOOK_URL) return;

  try {
    await fetch(config.CRM_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({
        source: "whatsapp-ai-lead-capture",
        lead
      })
    });
  } catch (error) {
    console.error("CRM webhook failed:", error);
  }
}
