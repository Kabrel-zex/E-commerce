import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// DELETE — Révoquer session
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const { sessionId } = await params;
  return proxyRequest(req, `/api/v1/auth/sessions/${sessionId}`);
}
