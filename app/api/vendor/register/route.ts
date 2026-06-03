import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Register as vendor
export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/register");
}
