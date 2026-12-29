import { NextResponse } from "next/server";
import Stripe from "stripe";
import { fulfillPaidCustomer } from "@/lib/fulfillment";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  const body = await request.text();
  const sig = request.headers.get("stripe-signature")!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    // Extract customer details from session metadata
    const customer = {
      businessName: session.metadata?.businessName || "New Client",
      email: session.customer_email || "",
      package: (session.metadata?.package as any) || "starter",
    };
    await fulfillPaidCustomer(customer);
  }

  return NextResponse.json({ received: true });
}