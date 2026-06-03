import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET | PUT | DELETE — Produit vendeur
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  return proxyRequest(req, `/api/v1/vendors/products/${productId}`);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  return proxyRequest(req, `/api/v1/vendors/products/${productId}`);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  return proxyRequest(req, `/api/v1/vendors/products/${productId}`);
}
