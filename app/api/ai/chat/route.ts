import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.API_URL || "http://localhost:8080";

// POST — Chatbot RAG (streaming SSE)
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("authorization");
    const body = await req.json();

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
    };
    if (token) headers["Authorization"] = token;

    const res = await fetch(`${BACKEND_URL}/api/v1/ai/chat`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    if (!res.body) {
      return NextResponse.json(
        { message: "Pas de réponse du serveur IA" },
        { status: 502 }
      );
    }

    return new NextResponse(res.body, {
      status: res.status,
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur de communication avec le serveur IA" },
      { status: 502 }
    );
  }
}
