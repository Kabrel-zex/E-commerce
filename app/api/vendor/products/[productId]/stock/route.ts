import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// PATCH — Mise à jour stock
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  return proxyRequest(req, `/api/v1/vendors/products/${productId}/stock`);
}
