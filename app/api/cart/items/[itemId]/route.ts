import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// PATCH — Modifier quantité article
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ itemId: string }> }
) {
  const { itemId } = await params;
  return proxyRequest(req, `/api/v1/cart/items/${itemId}`);
}

// DELETE — Supprimer article du panier
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ itemId: string }> }
) {
  const { itemId } = await params;
  return proxyRequest(req, `/api/v1/cart/items/${itemId}`);
}
