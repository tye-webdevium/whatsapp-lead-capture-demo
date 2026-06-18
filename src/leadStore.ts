import { Lead } from "./types.js";

const leads = new Map<string, Lead>();

export function getLead(phone: string): Lead {
  const existing = leads.get(phone);
  if (existing) return existing;

  const now = new Date().toISOString();

  const lead: Lead = {
    phone,
    stage: "new",
    score: 0,
    messages: [],
    createdAt: now,
    updatedAt: now
  };

  leads.set(phone, lead);
  return lead;
}

export function updateLead(lead: Lead): void {
  lead.updatedAt = new Date().toISOString();
  leads.set(lead.phone, lead);
}

export function listLeads(): Lead[] {
  return Array.from(leads.values());
}
