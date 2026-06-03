import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Téléchargement PDF FacturX
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ invoiceId: string }> }
) {
  const { invoiceId } = await params;
  return proxyRequest(req, `/api/v1/b2b/invoices/${invoiceId}/download`);
}
