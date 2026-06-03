import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.API_URL || "http://localhost:8080";

// POST — Vérifier code TOTP
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("authorization");
    const body = await req.json();
    const res = await fetch(`${BACKEND_URL}/api/v1/auth/2fa/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: token }),
      },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur lors de la vérification du code 2FA" },
      { status: 500 }
    );
  }
}
