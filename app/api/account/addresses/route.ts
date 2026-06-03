import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Liste adresses | POST — Créer adresse
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/auth/addresses");
}

export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/auth/addresses");
}
