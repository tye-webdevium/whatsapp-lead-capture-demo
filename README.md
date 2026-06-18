# WhatsApp Lead Capture Demo

A WhatsApp AI lead-capture demo using **TypeScript, Node.js, Express, Twilio WhatsApp, and OpenAI**.

This project receives WhatsApp messages through a Twilio webhook, qualifies the lead, asks follow-up questions, scores project fit, and hands qualified leads off to a booking link or optional CRM webhook.

## Skills demonstrated

- WhatsApp-style messaging workflow
- Twilio WhatsApp API
- Express webhook handling
- OpenAI API integration
- Lead qualification
- Conversation state management
- CRM webhook handoff
- Production-oriented TypeScript structure

## Features

- `/sms` webhook for Twilio WhatsApp inbound messages
- AI-powered response generation
- Lead scoring
- Conversation memory by phone number
- Qualified lead summary
- Booking link handoff
- Optional CRM webhook POST
- Health check endpoint

## Setup

```bash
npm install
cp .env.example .env
```

Add your credentials to `.env`.

## Run locally

```bash
npm run dev
```

## Expose local server with ngrok

```bash
ngrok http 3000
```

Then set your Twilio WhatsApp sandbox webhook to:

```text
https://your-ngrok-url.ngrok-free.app/webhooks/whatsapp
```

Method: `POST`

## Twilio WhatsApp Sandbox

1. Create or log in to Twilio.
2. Go to Messaging > Try it out > Send a WhatsApp message.
3. Join the sandbox from your phone.
4. Configure the inbound webhook URL.
5. Send a WhatsApp message to the sandbox number.

## Example conversation

User:

> I need someone to rebuild our WordPress site and connect leads into HubSpot.

Bot:

> What is your current site URL, what is the main business goal, and when do you need this completed?

User:

> Need it done within 30 days. Budget around $5k.

Bot:

> This looks like a qualified project. Summary: WordPress rebuild, HubSpot integration, 30-day timeline, $5k budget. Book here: ...

## Production notes

For production, add:

- Twilio request signature validation
- Persistent database storage
- Queue-based webhook processing
- Rate limiting
- Error monitoring
- CRM integration
- Calendar API integration
- Template-message approval handling
