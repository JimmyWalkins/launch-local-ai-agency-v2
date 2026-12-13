import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function generateAssetPreviews(lead: any) {
  if (!openai) {
    return {
      textPreview: `# Preview Package for ${lead.businessName}\n\n## Website Concept\nModern homepage with hero, services, testimonials, and strong CTA.\n\n## Google Ads\nHeadlines: Best ${lead.industry} in ${lead.city}, Affordable ${lead.industry}, Top Rated Local ${lead.industry}\n\n## Facebook Ads\n"Get more local customers with our proven system."\n\n## Local SEO\n1. Optimize Google Business Profile\n2. Build citations\n3. Add schema\n4. Collect reviews\n5. Create service pages`,
      mockupPrompts: [
        `Professional website homepage mockup for ${lead.businessName}, ${lead.industry}, modern clean design`,
        `Google search results showing ${lead.businessName} at top`,
        `Facebook ad creative for ${lead.businessName}`,
      ],
    };
  }

  const prompt = `Create a detailed preview package for ${lead.businessName} (${lead.industry || 'local business'}) in ${lead.city || 'their city'}.\nInclude:\n1. Website concept: 3-page structure (Home, Services, Contact), headline, key sections, CTA.\n2. Google Ads: 3 headlines + 2 descriptions + keywords.\n3. Facebook Ads: ad copy + audience suggestions.\n4. Local SEO: 5 quick wins (GBP, citations, schema, content, reviews).\nFormat as clean markdown.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }],
  });

  return {
    textPreview: completion.choices[0].message.content || 'Preview generated',
    mockupPrompts: [
      `Professional website homepage mockup for ${lead.businessName}, ${lead.industry}, modern clean design, mobile responsive, high conversion`,
      `Google search results page showing ${lead.businessName} at top with local pack`,
      `Facebook ad creative for ${lead.businessName}`,
    ],
  };
}

export async function fulfillPaidCustomer(lead: any) {
  // Stubs for real APIs – replace with actual Vercel deploy, Google Ads API, Meta API, GBP
  const website = {
    status: 'Deployed (demo)',
    url: `https://${(lead.businessName || 'client').toLowerCase().replace(/\s+/g, '-')}.vercel.app`,
    note: 'In production: generate Next.js code via AI, push to GitHub, deploy via Vercel API',
  };
  const googleAds = {
    status: 'Campaign created (paused)',
    keywords: [`local ${lead.industry}`, `${lead.industry} ${lead.city}`],
    budget: 20,
  };
  const facebookAds = {
    status: 'Ad set created',
    audience: `People in ${lead.city} interested in ${lead.industry}`,
  };
  const seo = {
    gbpPost: 'Posted promotional update',
    citations: 'Submitted to 15 directories',
    schema: 'LocalBusiness schema added',
    content: 'Service area pages generated',
  };

  return { website, googleAds, facebookAds, seo };
}
