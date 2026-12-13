import OpenAI from 'openai';
import twilio from 'twilio';
import sgMail from '@sendgrid/mail';

const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const twilioClient = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export async function generatePersonalizedMessage(lead: any, channel: 'sms' | 'email' = 'email'): Promise<string> {
  if (!openai) {
    return channel === 'sms'
      ? `Hi ${lead.businessName}! Launch Local here. We can build you a free website mockup + local SEO audit. Reply YES to see it.`
      : `Hi ${lead.businessName},\n\nI'm with Launch Local. We help ${lead.industry || 'local businesses'} in ${lead.city || 'your area'} get more customers with websites, Google/Facebook ads, and local SEO.\n\nI'd love to send you a free custom website + ads preview. Reply to this email or text us.\n\nBest,\nLaunch Local Team`;
  }

  const prompt = `You are a local marketing expert for Launch Local. Write a short, personalized ${channel} outreach to ${lead.businessName} in ${lead.city || 'their area'}.\nBusiness type: ${lead.industry || 'local service'}.\nOffer: Free website mockup + local SEO audit + Google Ads preview.\nKeep it under 160 chars for SMS, or 3-4 sentences for email. Professional but friendly.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
  });
  return completion.choices[0].message.content?.trim() || 'Personalized outreach message';
}

export async function sendColdSMS(lead: any): Promise<any> {
  const body = await generatePersonalizedMessage(lead, 'sms');
  if (!twilioClient || !process.env.TWILIO_PHONE) {
    console.log('[SIMULATED SMS]', body, 'to', lead.phone);
    return { status: 'simulated', body };
  }
  return twilioClient.messages.create({
    body,
    from: process.env.TWILIO_PHONE,
    to: lead.phone!,
  });
}

export async function sendColdEmail(lead: any): Promise<any> {
  const body = await generatePersonalizedMessage(lead, 'email');
  if (!process.env.SENDGRID_API_KEY || !process.env.FROM_EMAIL) {
    console.log('[SIMULATED EMAIL]', body, 'to', lead.email);
    return { status: 'simulated', body };
  }
  const msg = {
    to: lead.email!,
    from: process.env.FROM_EMAIL,
    subject: `Free website & ads preview for ${lead.businessName}`,
    text: body,
    html: `<p>${body.replace(/\n/g, '<br>')}</p><p>Reply to see your custom preview.</p>`,
  };
  return sgMail.send(msg);
}

export async function handleInbound(message: string, channel: string, lead: any): Promise<string> {
  if (!openai) {
    return `Thanks for your message! I'd be happy to generate a free website mockup and local SEO preview for ${lead.businessName}. Would you like me to send that now?`;
  }
  const prompt = `You are an AI sales agent for Launch Local marketing agency.\nLead info: ${JSON.stringify(lead)}\nIncoming ${channel} message: "${message}"\nRespond helpfully, qualify them, offer to generate a free website/ad/SEO preview, and push toward a paid package (website + ads + local SEO).\nKeep responses short and conversational.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
  });
  return completion.choices[0].message.content?.trim() || 'Thanks for reaching out!';
}
