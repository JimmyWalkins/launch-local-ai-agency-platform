import { NextResponse } from "next/server";
import { z } from "zod";

const LeadSchema = z.object({
  businessName: z.string(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  website: z.string().url().optional(),
  address: z.string().optional(),
  category: z.string().optional(),
  rating: z.number().optional(),
  reviews: z.number().optional(),
  source: z.string().default("appy-py"),
});

// In-memory store for demo. Replace with Supabase/Prisma/DynamoDB
const leads: any[] = [];

export async function GET() {
  return NextResponse.json({ leads, count: leads.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lead = LeadSchema.parse(body);
    const newLead = {
      id: crypto.randomUUID(),
      ...lead,
      status: "new",
      score: calculateScore(lead),
      createdAt: new Date().toISOString(),
    };
    leads.push(newLead);
    return NextResponse.json(newLead, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid lead data" }, { status: 400 });
  }
}

function calculateScore(lead: any): number {
  let score = 50;
  if (lead.rating && lead.rating < 4.5) score += 15; // opportunity
  if (lead.reviews && lead.reviews < 50) score += 10;
  if (!lead.website) score += 20; // no website = high opportunity
  if (lead.category?.toLowerCase().includes("plumber") || 
      lead.category?.toLowerCase().includes("hvac") ||
      lead.category?.toLowerCase().includes("dental")) score += 10;
  return Math.min(100, score);
}