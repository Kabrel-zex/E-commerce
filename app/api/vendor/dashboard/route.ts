import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Vendor KPI dashboard
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/dashboard");
}
