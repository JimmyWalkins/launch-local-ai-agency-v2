import { NextResponse } from 'next/server';
import { getLead, updateLead } from '@/lib/store';
import { generateAssetPreviews } from '@/lib/agents';

export async function POST(
  request: Request,
  { params }: { params: { leadId: string } }
) {
  const lead = getLead(params.leadId);
  if (!lead) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
  }
  
  const previews = await generateAssetPreviews(lead);
  updateLead(params.leadId, { preview: previews, status: 'preview_sent' });
  
  return NextResponse.json(previews);
}
