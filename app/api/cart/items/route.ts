import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Ajouter article au panier
export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/cart/items");
}
