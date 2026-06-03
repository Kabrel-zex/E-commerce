import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Détail devis | PATCH — Modifier devis
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ quoteId: string }> }
) {
  const { quoteId } = await params;
  return proxyRequest(req, `/api/v1/b2b/quotes/${quoteId}`);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ quoteId: string }> }
) {
  const { quoteId } = await params;
  return proxyRequest(req, `/api/v1/b2b/quotes/${quoteId}`);
}
