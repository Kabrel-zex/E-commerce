import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Approve / Reject produit
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  return proxyRequest(req, `/api/v1/admin/products/${productId}/moderate`);
}
