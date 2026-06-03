import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Catalogue vendeur | POST — Créer produit
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/products");
}

export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/products");
}
