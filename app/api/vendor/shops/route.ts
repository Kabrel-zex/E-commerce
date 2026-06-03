import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — List vendor shops
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/shops");
}

// POST — Create a new shop
export async function POST(req: NextRequest) {
  return proxyRequest(req, "/api/v1/vendors/shops");
}
