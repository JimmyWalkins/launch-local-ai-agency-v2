# Launch Local AI Agency v2

**Fully automated marketing agency platform for local businesses.**

Integrates with your existing lead generator → auto cold SMS/email outreach + AI responder → AI asset previews → paid customer autopilot (website build/deploy, Google Ads, Facebook Ads, local SEO).

## Features

- **Lead Ingestion**: POST to `/api/leads` from your lead generator (Appy.py, scrapers, forms, etc.) or add manually in the dashboard.
- **Auto Cold Contact**: Personalized SMS (Twilio) + Email (SendGrid) on new lead.
- **AI Responder**: Inbound SMS webhook (`/api/webhooks/sms`) with conversational AI agent.
- **Asset Preview Agent**: Generates website concept, Google/Facebook ad copy, local SEO plan. Shareable with prospects.
- **Paid Fulfillment Autopilot**: On conversion, automatically builds/deploys website (Vercel), sets up Google + Facebook ads, and runs local SEO tasks.

## Tech Stack

- Next.js 16 + TypeScript + Tailwind
- OpenAI (or Grok) for all AI agents
- Twilio (SMS) + SendGrid (Email)
- In-memory store (swap for Supabase/Postgres)
- Ready for Vercel deployment

## Quick Start

1. Clone the repo
2. Run `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` in the folder (overwrite if needed) then replace the files below, OR copy the source files into a fresh Next.js project.
3. `npm install openai twilio @sendgrid/mail dotenv stripe axios uuid && npm install -D @types/uuid`
4. Copy `.env.example` → `.env.local` and add your API keys
5. `npm run dev`
6. Open http://localhost:3000

## Connect Your Lead Generator

POST JSON to `https://your-domain.com/api/leads`:

```json
{
  "businessName": "Joe's Plumbing",
  "industry": "Plumbing",
  "city": "Bakersfield",
  "phone": "+16615551234",
  "email": "joe@example.com"
}
```

This automatically starts the cold outreach sequence.

## Production Next Steps

- Replace in-memory store with Supabase (see your other repos for schema)
- Implement real Vercel deploy in fulfillment (generate code → GitHub → Vercel API)
- Connect Google Ads API + Meta Marketing API
- Add Stripe webhook for automatic conversion
- Set up Twilio webhook URL for inbound SMS
- Deploy this dashboard to Vercel

Built for Launch Local 661 – scale local service businesses on autopilot.
