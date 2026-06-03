import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ROUTES = [
  "/",
  "/home",
  "/products",
  "/categories",
  "/search",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
];

const ROLE_ROUTES: Record<string, string[]> = {
  "/account": ["B2C_BUYER", "B2B_BUYER", "VENDOR", "ADMIN", "SUPER_ADMIN"],
  "/b2b": ["B2B_BUYER", "ADMIN", "SUPER_ADMIN"],
  "/seller": ["VENDOR", "ADMIN", "SUPER_ADMIN"],
  "/admin": ["ADMIN", "SUPER_ADMIN"],
  "/messages": ["B2C_BUYER", "B2B_BUYER", "VENDOR", "ADMIN", "SUPER_ADMIN"],
};

// Pre-compute public route set for O(1) lookups on exact matches
const PUBLIC_EXACT = new Set(PUBLIC_ROUTES);

function isPublicRoute(pathname: string): boolean {
  if (PUBLIC_EXACT.has(pathname)) return true;
  return PUBLIC_ROUTES.some((r) => pathname.startsWith(`${r}/`));
}

function redirectToLogin(request: NextRequest, pathname: string) {
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("callbackUrl", pathname);
  return NextResponse.redirect(loginUrl);
}

// Decode JWT payload without Buffer (safe in both Edge and Node.js runtimes).
// atob() is a standard Web API available in Edge Runtime + Node.js 16+.
function decodeJwtPayload(token: string): Record<string, unknown> {
  const part = token.split(".")[1] ?? "";
  // Convert base64url → standard base64 and add padding
  const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "=",
  );
  return JSON.parse(atob(padded)) as Record<string, unknown>;
}

// Extract role from JWT — handles multiple Spring Security claim formats:
//   role: "B2C_BUYER"                          (custom single string)
//   roles: ["B2C_BUYER"]                        (custom array)
//   authorities: [{authority: "ROLE_B2C_BUYER"}] (Spring Security default)
//   authorities: ["ROLE_B2C_BUYER"]              (simplified array)
function extractRole(payload: Record<string, unknown>): string {
  if (typeof payload.role === "string" && payload.role) return payload.role;

  if (Array.isArray(payload.roles)) {
    const first = payload.roles[0];
    if (typeof first === "string" && first) return first.replace(/^ROLE_/, "");
    // Handle old Spring Security GrantedAuthority format serialized as object
    if (first && typeof first === "object" && "authority" in first) {
      const auth = (first as { authority: string }).authority;
      return auth.replace(/^ROLE_/, "");
    }
  }

  if (Array.isArray(payload.authorities)) {
    const first = payload.authorities[0];
    if (first && typeof first === "object" && "authority" in first) {
      const auth = (first as { authority: string }).authority;
      return auth.replace(/^ROLE_/, "");
    }
    if (typeof first === "string" && first) return first.replace(/^ROLE_/, "");
  }

  return "GUEST";
}

// Redirect an authenticated user with wrong role to their own dashboard.
function roleFallback(role: string, request: NextRequest) {
  const dest =
    role === "VENDOR"
      ? "/seller"
      : role === "ADMIN" || role === "SUPER_ADMIN"
        ? "/admin"
        : role === "B2B_BUYER"
          ? "/b2b"
          : role === "GUEST"
            ? "/login"
            : "/account";
  return NextResponse.redirect(new URL(dest, request.url));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes, static files, and API routes
  if (
    isPublicRoute(pathname) ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Check for auth token
  const token =
    request.cookies.get("accessToken")?.value ||
    request.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    return redirectToLogin(request, pathname);
  }

  // Decode JWT payload for role-based checks (without verification —
  // verification happens server-side)
  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Malformed JWT");

    const payload = decodeJwtPayload(token);

    // Check token expiry client-side (early rejection before hitting backend)
    const exp = typeof payload.exp === "number" ? payload.exp : 0;
    if (exp > 0 && exp * 1000 < Date.now()) {
      return redirectToLogin(request, pathname);
    }

    const userRole = extractRole(payload);

    // Check role-based routes
    for (const [routePrefix, allowedRoles] of Object.entries(ROLE_ROUTES)) {
      if (pathname.startsWith(routePrefix)) {
        if (!allowedRoles.includes(userRole)) {
          // Redirect to the user's own dashboard, NOT to "/" which
          // blindly redirects to /home via app/page.tsx
          return roleFallback(userRole, request);
        }
        break;
      }
    }
  } catch {
    // If JWT parsing fails for any reason, require re-authentication
    return redirectToLogin(request, pathname);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images|fonts).*)"],
};
