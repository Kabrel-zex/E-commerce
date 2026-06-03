import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Vendor profile/settings
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/settings");
}

// PATCH — Update vendor profile/settings
export async function PATCH(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/settings");
}
