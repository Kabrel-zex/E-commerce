import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Configuration système
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/admin/settings");
}

// PATCH — Mise à jour configuration
export async function PATCH(req: NextRequest) {
  return proxyRequest(req, "/api/v1/admin/settings");
}
