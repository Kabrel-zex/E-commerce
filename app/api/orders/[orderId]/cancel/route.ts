import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Annuler commande (si non expédiée)
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  return proxyRequest(req, `/api/v1/orders/${orderId}/cancel`);
}
