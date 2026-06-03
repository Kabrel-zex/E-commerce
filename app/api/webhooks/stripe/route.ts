import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.API_URL || "http://localhost:8080";
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || "";

// POST — Webhooks Stripe (payment_intent.*)
export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get("stripe-signature") || "";
    const rawBody = await req.text();

    const res = await fetch(`${BACKEND_URL}/api/v1/webhooks/stripe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "stripe-signature": signature,
      },
      body: rawBody,
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur webhook Stripe" },
      { status: 500 }
    );
  }
}
