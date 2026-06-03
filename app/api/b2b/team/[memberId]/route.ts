import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// PATCH — Modifier membre | DELETE — Supprimer membre
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  const { memberId } = await params;
  return proxyRequest(req, `/api/v1/b2b/team/${memberId}`);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  const { memberId } = await params;
  return proxyRequest(req, `/api/v1/b2b/team/${memberId}`);
}
