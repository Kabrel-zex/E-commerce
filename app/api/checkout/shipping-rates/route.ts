import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Calcul frais livraison par vendeur
export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/delivery/quotes");
}
