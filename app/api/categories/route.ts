import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Arbre catégories complet
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/categories");
}
