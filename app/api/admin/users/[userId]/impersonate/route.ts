import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// POST — Usurpation d'identité (super_admin)
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  return proxyRequest(req, `/api/v1/admin/users/${userId}/impersonate`);
}
