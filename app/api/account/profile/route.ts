import { NextRequest } from "next/server";
import { proxyRequest } from "@/lib/api/proxy";

// GET — Profil utilisateur
export async function GET(req: NextRequest) {
  return proxyRequest(req, "/api/v1/auth/profile");
}

// PATCH — Mettre à jour profil
export async function PATCH(req: NextRequest) {
  return proxyRequest(req, "/api/v1/auth/profile");
}
