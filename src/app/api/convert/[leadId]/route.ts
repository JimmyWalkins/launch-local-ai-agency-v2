import { NextResponse } from 'next/server';
import { getLead, updateLead } from '@/lib/store';
import { fulfillPaidCustomer } from '@/lib/agents';

export async function POST(
  request: Request,
  { params }: { params: { leadId: string } }
) {
  const lead = getLead(params.leadId);
  if (!lead) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
  }
  
  const results = await fulfillPaidCustomer(lead);
  updateLead(params.leadId, { 
    status: 'fulfilled', 
    fulfillment: results 
  });
  
  return NextResponse.json({ success: true, results });
}
