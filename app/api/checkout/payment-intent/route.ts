import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Création PaymentIntent Stripe
export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/payments/stripe/intent");
}
