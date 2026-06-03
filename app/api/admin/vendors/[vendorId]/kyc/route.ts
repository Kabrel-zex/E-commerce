import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Valider / rejeter KYC
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ vendorId: string }> }
) {
  const { vendorId } = await params;
  return proxyRequest(req, `/api/v1/admin/vendors/${vendorId}/kyc`);
}
