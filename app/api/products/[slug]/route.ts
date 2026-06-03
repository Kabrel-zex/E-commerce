import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Fiche produit par slug
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  return proxyRequest(req, `/api/v1/products/${slug}`);
}
