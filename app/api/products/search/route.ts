import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Recherche full-text + sémantique
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/search");
}
