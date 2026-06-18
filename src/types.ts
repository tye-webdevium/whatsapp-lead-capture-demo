export type LeadStage = "new" | "qualifying" | "qualified" | "unqualified";

export interface Lead {
  phone: string;
  stage: LeadStage;
  score: number;
  messages: string[];
  summary?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AiLeadResponse {
  reply: string;
  summary: string;
  score: number;
  stage: LeadStage;
  shouldSendBookingLink: boolean;
  missingFields: string[];
}
