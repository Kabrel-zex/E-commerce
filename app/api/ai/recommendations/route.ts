import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Recommandations produits (RAG)
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/ai/recommendations");
}
