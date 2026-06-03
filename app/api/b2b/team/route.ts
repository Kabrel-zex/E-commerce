import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Liste membres | POST — Ajouter membre
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/b2b/team");
}

export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/b2b/team");
}
