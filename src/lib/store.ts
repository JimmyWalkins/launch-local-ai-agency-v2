// In-memory store for demo. Replace with Supabase/Postgres in production.
import { v4 as uuidv4 } from 'uuid';

export interface Lead {
  id: string;
  businessName: string;
  industry?: string;
  city?: string;
  phone?: string;
  email?: string;
  website?: string;
  status: 'new' | 'contacted' | 'engaged' | 'preview_sent' | 'paid' | 'fulfilled';
  createdAt: string;
  preview?: any;
  fulfillment?: any;
  notes?: string;
}

const leads = new Map<string, Lead>();

export function addLead(data: Partial<Lead>): Lead {
  const lead: Lead = {
    id: uuidv4(),
    businessName: data.businessName || 'Unknown Business',
    industry: data.industry,
    city: data.city || 'Bakersfield',
    phone: data.phone,
    email: data.email,
    website: data.website,
    status: 'new',
    createdAt: new Date().toISOString(),
    ...data,
  };
  leads.set(lead.id, lead);
  return lead;
}

export function getLead(id: string): Lead | undefined {
  return leads.get(id);
}

export function getAllLeads(): Lead[] {
  return Array.from(leads.values());
}

export function updateLead(id: string, updates: Partial<Lead>): Lead | undefined {
  const lead = leads.get(id);
  if (!lead) return undefined;
  const updated = { ...lead, ...updates };
  leads.set(id, updated);
  return updated;
}
