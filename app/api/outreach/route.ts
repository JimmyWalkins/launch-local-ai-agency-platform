import { NextResponse } from "next/server";
import { sendEmail, sendSMS, generateColdEmail, generateColdSMS } from "@/lib/outreach";

export async function POST(request: Request) {
  const body = await request.json();
  const { leadId, channel = "both" } = body;

  // In real app, fetch lead from DB
  const lead = {
    businessName: body.businessName || "Local Business",
    email: body.email,
    phone: body.phone,
    category: body.category,
  };

  const results: any = {};

  if ((channel === "email" || channel === "both") && lead.email) {
    const email = generateColdEmail(lead.businessName, lead.category);
    results.email = await sendEmail(lead.email, email.subject, email.html);
  }

  if ((channel === "sms" || channel === "both") && lead.phone) {
    const sms = generateColdSMS(lead.businessName);
    results.sms = await sendSMS(lead.phone, sms);
  }

  return NextResponse.json({ success: true, results });
}