import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Liste commandes | POST — Créer commande
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/orders");
}

export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/orders");
}
