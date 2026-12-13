import { NextResponse } from 'next/server';
import { getAllLeads } from '@/lib/store';
import { handleInbound } from '@/lib/outreach';

export async function POST(request: Request) {
  const formData = await request.formData();
  const from = formData.get('From') as string;
  const body = formData.get('Body') as string;
  
  const leads = getAllLeads();
  const lead = leads.find(l => l.phone === from) || { 
    businessName: 'Unknown', 
    phone: from,
    id: 'temp'
  };
  
  const reply = await handleInbound(body, 'sms', lead);
  
  // Twilio expects TwiML
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>${reply}</Message>
</Response>`;
  
  return new NextResponse(twiml, {
    headers: { 'Content-Type': 'text/xml' },
  });
}
