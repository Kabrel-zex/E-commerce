import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.API_URL || "http://localhost:8080";

// POST — Webhooks Orange Money
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const res = await fetch(`${BACKEND_URL}/api/v1/webhooks/orange-money`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: rawBody,
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur webhook Orange Money" },
      { status: 500 }
    );
  }
}
