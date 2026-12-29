# Launch Local AI Agency Platform

AI-powered marketing agency automation system for Launch Local 661 (Bakersfield, CA).

## Features

1. **Lead Generation Integration**
   - Connects to your existing Appy.py lead generator (Google Places / Yelp discovery)
   - Lead scoring, enrichment, and CRM dashboard

2. **Automated Cold Outreach & Responder**
   - SMS via Twilio
   - Email via Resend
   - AI-powered personalized sequences
   - Auto-responder for replies

3. **AI Asset Preview Agent**
   - Generates website mockups, ad creative previews, and local SEO reports for prospects
   - Personalized to business niche and location

4. **Paid Customer Autopilot**
   - On Stripe payment success → trigger fulfillment:
     - Generate & deploy custom website (Vercel)
     - Launch Google Ads & Meta (Facebook) Ads campaigns
     - Local SEO optimization (GBP, citations, on-page)

## Tech Stack

- Next.js 15 + TypeScript + Tailwind
- AI agents (modular)
- Twilio (SMS), Resend (Email), Stripe (Payments)
- Vercel deployment
- Integrates with your AWS Lambda lead gen (Appy.py)

## Setup

1. Clone and install:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill API keys.

3. Run:
   ```bash
   npm run dev
   ```

## Integration with Appy.py Lead Generator

Your lead gen lives in the private `Appy.py` repo. This platform exposes webhooks and API routes to ingest leads from your Lambda functions or DynamoDB.

## Compliance Note

Cold outreach must follow TCPA (SMS) and CAN-SPAM (Email). Always include opt-out. Use dedicated sending domains and warm them up.

Built for Launch Local – local businesses in Bakersfield and surrounding areas.