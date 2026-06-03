import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.API_URL || "http://localhost:8080";

// NextAuth.js placeholder — OAuth2 Google / Facebook / LinkedIn
// Replace with actual NextAuth configuration when providers are ready

export async function GET(req: NextRequest) {
  return NextResponse.json(
    { message: "OAuth providers not yet configured" },
    { status: 501 }
  );
}

export async function POST(req: NextRequest) {
  return NextResponse.json(
    { message: "OAuth providers not yet configured" },
    { status: 501 }
  );
}
