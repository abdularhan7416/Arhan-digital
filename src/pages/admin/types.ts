export interface Enquiry {
  id: string;
  full_name: string;
  business_name: string;
  whatsapp: string;
  email: string;
  industry: string;
  service: string;
  budget: string;
  description: string;
  fields?: {
    notes?: string;
    date?: string;
    amount?: string;
    flag?: string;
    source?: string;
  };
  lead_notes?: string;
  follow_up_at?: string | null;
  confirmed_inr?: number;
  channel?: string;
  status: string;
  source: string;
  created_at: string;
  updated_at: string;
}

export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Interested",
  "Lost",
  "Demo Scheduled",
  "Proposal Sent",
  "Converted",
  "Closed",
] as const;
