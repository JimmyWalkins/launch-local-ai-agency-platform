import { NextResponse } from "next/server";
import { generateAssetPreview } from "@/lib/previewAgent";

export async function POST(request: Request) {
  const lead = await request.json();
  const preview = await generateAssetPreview(lead);
  return NextResponse.json(preview);
}