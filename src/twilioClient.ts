import twilio from "twilio";
import { config } from "./config.js";

const client = twilio(config.TWILIO_ACCOUNT_SID, config.TWILIO_AUTH_TOKEN);

export async function sendWhatsAppMessage(to: string, body: string): Promise<void> {
  await client.messages.create({
    from: config.TWILIO_WHATSAPP_NUMBER,
    to,
    body
  });
}
