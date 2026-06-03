import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Accepter devis → commande
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ quoteId: string }> }
) {
  const { quoteId } = await params;
  return proxyRequest(req, `/api/v1/b2b/quotes/${quoteId}/accept`);
}
