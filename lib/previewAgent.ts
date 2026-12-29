// AI Asset Preview Agent
// Generates mock website descriptions, ad copy, and local SEO recommendations

export async function generateAssetPreview(lead: {
  businessName: string;
  category?: string;
  address?: string;
  rating?: number;
  reviews?: number;
}) {
  const city = "Bakersfield";
  const category = lead.category || "local business";

  // In production, call OpenAI / Grok here for richer generation
  const preview = {
    website: {
      headline: `${lead.businessName} – Trusted ${category} in ${city}`,
      subheadline: `Professional service, fast response, 5-star local reputation.`,
      sections: [
        "Hero with call-to-action",
        "Services overview",
        "Reviews / social proof",
        "Contact form + click-to-call",
        "Service area map",
      ],
      suggestedDomain: `${lead.businessName.toLowerCase().replace(/\s+/g, "")}.com`,
    },
    googleAds: {
      headlines: [
        `${category} in ${city}`,
        `Best ${category} Near You`,
        `Call ${lead.businessName} Today`,
      ],
      descriptions: [
        `Top-rated ${category} serving ${city}. Fast response, fair pricing.`,
        `Get a free quote from ${lead.businessName}. Locally owned.`,
      ],
    },
    facebookAds: {
      primaryText: `Looking for a reliable ${category} in ${city}? ${lead.businessName} has you covered.`,
      headline: `${lead.businessName} | ${city} ${category}`,
    },
    localSEO: {
      googleBusinessProfile: "Claim / optimize GBP with photos, posts, and Q&A",
      citations: "Build consistent NAP across Yelp, BBB, local directories",
      onPage: "Service area pages, schema markup, review generation",
      contentIdeas: [
        `${category} tips for ${city} homeowners`,
        `Why choose a local ${category} over big chains`,
      ],
    },
    opportunityScore: lead.rating && lead.rating < 4.5 ? "High (reviews need help)" : "Medium",
  };

  return preview;
}