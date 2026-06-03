import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET | PATCH — Détail/modification utilisateur (suspend, rôle)
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  return proxyRequest(req, `/api/v1/admin/users/${userId}`);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  return proxyRequest(req, `/api/v1/admin/users/${userId}`);
}
