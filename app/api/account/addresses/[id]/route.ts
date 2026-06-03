import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// PATCH — Modifier adresse
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return proxyRequest(req, `/api/v1/auth/addresses/${id}`);
}

// DELETE — Supprimer adresse
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return proxyRequest(req, `/api/v1/auth/addresses/${id}`);
}
