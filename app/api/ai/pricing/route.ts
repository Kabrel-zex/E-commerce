import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Suggestions tarification dynamique
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/ai/pricing");
}
