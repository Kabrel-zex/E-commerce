import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Liste produits paginée (public)
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/products");
}
