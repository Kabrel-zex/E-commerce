import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Inscription entreprise B2B
export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/b2b/companies");
}
