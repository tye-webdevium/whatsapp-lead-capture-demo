import "dotenv/config";
import { z } from "zod";

const EnvSchema = z.object({
  PORT: z.coerce.number().default(3000),
  OPENAI_API_KEY: z.string().min(1),
  TWILIO_ACCOUNT_SID: z.string().min(1),
  TWILIO_AUTH_TOKEN: z.string().min(1),
  TWILIO_WHATSAPP_NUMBER: z.string().min(1),
  BUSINESS_NAME: z.string().default("Webdevium"),
  BOOKING_URL: z.string().url(),
  CRM_WEBHOOK_URL: z.string().url().optional().or(z.literal(""))
});

export const config = EnvSchema.parse(process.env);
