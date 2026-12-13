import { NextResponse } from 'next/server';
import { addLead, getAllLeads } from '@/lib/store';
import { sendColdSMS, sendColdEmail } from '@/lib/outreach';

export async function GET() {
  return NextResponse.json(getAllLeads());
}

export async function POST(request: Request) {
  const body = await request.json();
  const lead = addLead(body);
  
  // Auto start cold outreach
  if (lead.phone) {
    await sendColdSMS(lead).catch(console.error);
  }
  if (lead.email) {
    await sendColdEmail(lead).catch(console.error);
  }
  
  return NextResponse.json({ success: true, lead });
}
