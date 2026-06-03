import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Marquer expédiée + tracking
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  return proxyRequest(req, `/api/v1/vendors/orders/${orderId}/ship`);
}
