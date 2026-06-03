import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Liste devis | POST — Créer devis
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/b2b/quotes");
}

export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/b2b/quotes");
}
