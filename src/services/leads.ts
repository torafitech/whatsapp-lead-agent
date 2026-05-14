import { createClient } from '@supabase/supabase-js';
import { LeadData } from '../types/lead';
import { Message } from '../types/session';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

export async function saveLead(lead: LeadData, conversation: Message[]): Promise<void> {
  const { error } = await supabase.from('leads').insert({
    phone: lead.phone,
    name: lead.name,
    company: lead.company,
    company_size: lead.companySize,
    service_interest: lead.serviceInterest,
    budget_range: lead.budgetRange,
    timeline: lead.timeline,
    pain_point: lead.painPoint,
    email: lead.email,
    best_time_to_call: lead.bestTimeToCall,
    status: 'new',
    raw_conversation: conversation,
  });

  if (error) throw new Error(`Supabase insert failed: ${error.message}`);
}
