import OpenAI from "openai";
import { config } from "./config.js";
import { AiLeadResponse, Lead } from "./types.js";

const openai = new OpenAI({
  apiKey: config.OPENAI_API_KEY
});

function parseJson(text: string): AiLeadResponse {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) {
    return {
      reply: text || "Can you share more about what you need built or automated?",
      summary: "No structured summary available.",
      score: 20,
      stage: "qualifying",
      shouldSendBookingLink: false,
      missingFields: ["project type", "timeline", "budget", "business goal"]
    };
  }

  return JSON.parse(match[0]) as AiLeadResponse;
}

export async function qualifyLead(lead: Lead, latestMessage: string): Promise<AiLeadResponse> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.35,
    messages: [
      {
        role: "system",
        content: `
You are an AI WhatsApp lead-capture assistant for ${config.BUSINESS_NAME}.
Qualify leads for software development, website development, AI automation, integrations, and ecommerce projects.

Return strict JSON only:
{
  "reply": "string",
  "summary": "string",
  "score": number from 0 to 100,
  "stage": "new" | "qualifying" | "qualified" | "unqualified",
  "shouldSendBookingLink": boolean,
  "missingFields": ["string"]
}

Qualification criteria:
- project type is clear
- business goal is clear
- timeline is known
- budget or buying intent is present
- issue is relevant to software, website, automation, ecommerce, CRM, or integration work

Rules:
- Keep replies short enough for WhatsApp.
- Ask one or two direct follow-up questions at a time.
- If qualified, summarize the project and recommend booking.
- Do not claim someone will call immediately.
- Do not overpromise.
`
      },
      {
        role: "user",
        content: `
Current lead:
${JSON.stringify(lead, null, 2)}

Latest message:
${latestMessage}
`
      }
    ]
  });

  return parseJson(response.choices[0]?.message?.content ?? "");
}
