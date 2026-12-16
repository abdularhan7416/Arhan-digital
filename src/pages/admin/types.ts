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
  status: string;
  source: string;
  created_at: string;
  updated_at: string;
}

export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Demo Scheduled',
  'Proposal Sent',
  'Converted',
  'Closed',
] as const;
