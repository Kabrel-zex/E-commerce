import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Single shop detail
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ shopId: string }> },
) {
  const { shopId } = await params;
  return proxyRequest(req, `/api/v1/vendors/shops/${shopId}`);
}

// PATCH — Update shop
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ shopId: string }> },
) {
  const { shopId } = await params;
  return proxyRequest(req, `/api/v1/vendors/shops/${shopId}`);
}

// DELETE — Delete shop
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ shopId: string }> },
) {
  const { shopId } = await params;
  return proxyRequest(req, `/api/v1/vendors/shops/${shopId}`);
}
