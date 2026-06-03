import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Commandes reçues par le vendeur
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/orders");
}
