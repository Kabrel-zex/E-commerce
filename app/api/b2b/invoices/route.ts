import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Liste factures
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/b2b/invoices");
}
