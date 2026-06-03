import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Données tracking temps réel
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  return proxyRequest(req, `/api/v1/orders/${orderId}/tracking`);
}
