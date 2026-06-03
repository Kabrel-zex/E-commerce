import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — KPIs vendeur (ClickHouse)
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/analytics");
}
