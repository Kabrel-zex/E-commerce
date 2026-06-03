import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// PATCH — Mise à jour statut commande
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  return proxyRequest(req, `/api/v1/admin/orders/${orderId}`);
}
