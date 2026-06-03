import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Export vendor analytics as CSV
export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/export");
}
