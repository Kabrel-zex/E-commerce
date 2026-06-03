import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — KPIs plateforme globaux
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/admin/analytics");
}
