import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.API_URL || "http://localhost:8080";

// POST — Import CSV/XML (multipart)
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("authorization");
    const formData = await req.formData();

    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = token;

    const res = await fetch(`${BACKEND_URL}/api/v1/vendors/products/import`, {
      method: "POST",
      headers,
      body: formData,
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur lors de l'import" },
      { status: 500 }
    );
  }
}
