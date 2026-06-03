import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.API_URL || "http://localhost:8080";
const MAX_BODY_SIZE = 5 * 1024 * 1024; // 5 MB
const REQUEST_TIMEOUT = 30_000; // 30s

/**
 * Generic BFF proxy helper — forwards requests to backend microservices.
 * Passes Authorization header, query params, and correlation ID automatically.
 */
export async function proxyRequest(
  req: NextRequest,
  backendPath: string,
  options?: { method?: string; body?: unknown; timeoutMs?: number },
) {
  const method = options?.method || req.method;
  const token = req.headers.get("authorization");

  const url = new URL(`${BACKEND_URL}${backendPath}`);
  if (method === "GET") {
    req.nextUrl.searchParams.forEach((value, key) => {
      url.searchParams.set(key, value);
    });
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (token) headers["Authorization"] = token;

  // Forward correlation ID for distributed tracing
  const correlationId =
    req.headers.get("x-correlation-id") || crypto.randomUUID();
  headers["X-Correlation-ID"] = correlationId;

  const fetchOptions: RequestInit = { method, headers };

  if (method !== "GET" && method !== "HEAD") {
    if (options?.body !== undefined) {
      fetchOptions.body = JSON.stringify(options.body);
    } else {
      try {
        const body = await req.text();
        // Enforce body size limit
        if (body.length > MAX_BODY_SIZE) {
          return NextResponse.json(
            { message: "Corps de requête trop volumineux" },
            { status: 413 },
          );
        }
        fetchOptions.body = body;
      } catch {
        // no body
      }
    }
  }

  // AbortController for request timeout
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    options?.timeoutMs ?? REQUEST_TIMEOUT,
  );
  fetchOptions.signal = controller.signal;

  try {
    const res = await fetch(url.toString(), fetchOptions);
    const contentType = res.headers.get("content-type") || "";

    const responseHeaders: Record<string, string> = {
      "X-Correlation-ID": correlationId,
    };

    if (contentType.includes("application/json")) {
      const data = await res.json();
      return NextResponse.json(data, {
        status: res.status,
        headers: responseHeaders,
      });
    }

    const blob = await res.blob();
    return new NextResponse(blob, {
      status: res.status,
      headers: {
        ...responseHeaders,
        "Content-Type": contentType,
        "Content-Disposition": res.headers.get("content-disposition") || "",
      },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return NextResponse.json(
        { message: "Délai d'attente du serveur dépassé" },
        { status: 504 },
      );
    }
    return NextResponse.json(
      { message: "Erreur de communication avec le serveur" },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
