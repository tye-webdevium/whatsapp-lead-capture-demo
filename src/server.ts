import express from "express";
import bodyParser from "body-parser";
import { config } from "./config.js";
import { getLead, listLeads, updateLead } from "./leadStore.js";
import { quickScore } from "./scoring.js";
import { qualifyLead } from "./openaiClient.js";
import { sendWhatsAppMessage } from "./twilioClient.js";
import { sendLeadToCrm } from "./crm.js";

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "whatsapp-lead-capture-demo" });
});

app.get("/leads", (_req, res) => {
  res.json(listLeads());
});

app.post("/webhooks/whatsapp", async (req, res) => {
  res.status(200).send("OK");

  try {
    const from = req.body.From;
    const body = req.body.Body;

    if (!from || !body) {
      console.warn("Invalid Twilio payload:", req.body);
      return;
    }

    const lead = getLead(from);

    lead.messages.push(body);
    lead.score = quickScore(body, lead);

    const ai = await qualifyLead(lead, body);

    lead.score = Math.max(lead.score, ai.score);
    lead.stage = ai.stage;
    lead.summary = ai.summary;

    updateLead(lead);

    let reply = ai.reply;

    if (ai.shouldSendBookingLink || lead.stage === "qualified") {
      reply += `\n\nBook a call here: ${config.BOOKING_URL}`;
      await sendLeadToCrm(lead);
    }

    await sendWhatsAppMessage(from, reply);
  } catch (error) {
    console.error("Webhook processing error:", error);
  }
});

app.listen(config.PORT, () => {
  console.log(`WhatsApp lead capture demo running on port ${config.PORT}`);
});
