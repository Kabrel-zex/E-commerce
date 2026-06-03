import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Panier utilisateur
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/cart");
}

// DELETE — Vider le panier
export async function DELETE(req: NextRequest) {
  return proxyRequest(req, "/api/v1/cart");
}
