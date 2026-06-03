import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/auth.store";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

const getCookie = (name: string): string | null => {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name}=([^;]*)`, "u"),
  );
  return match ? decodeURIComponent(match[1]!) : null;
};

// Decode JWT exp claim without any extra library
const getTokenExpiry = (token: string): number => {
  try {
    const parts = token.split(".");
    const payload = JSON.parse(atob(parts[1] ?? "")) as { exp?: number };
    return typeof payload.exp === "number" ? payload.exp * 1000 : 0;
  } catch {
    return 0;
  }
};

// ── Refresh token mutex — prevents parallel refresh storms ───────────────────
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null) => {
  failedQueue.forEach((p) => {
    if (token) p.resolve(token);
    else p.reject(error);
  });
  failedQueue = [];
};

// Shared refresh execution (used by both interceptors)
const executeRefresh = async (): Promise<string> => {
  const refreshToken = getCookie("refreshToken");
  if (!refreshToken) throw new Error("No refresh token");
  const response = await axios.post(`${BASE_URL}/api/v1/auth/refresh`, {
    refreshToken,
  });
  const payload = response.data?.data ?? response.data;
  const newAccessToken: string = payload.accessToken;
  const store = useAuthStore.getState();
  if (store.user) {
    store.setAuth(
      payload.user || store.user,
      newAccessToken,
      payload.refreshToken,
      payload.expiresIn,
    );
  }
  return newAccessToken;
};

// Auth endpoints that must NEVER trigger the silent-refresh-on-401 flow.
const AUTH_ENDPOINTS_NO_REFRESH = [
  "/api/v1/auth/login",
  "/api/v1/auth/register",
  "/api/v1/auth/refresh",
  "/api/v1/auth/forgot-password",
  "/api/v1/auth/reset-password",
  "/api/v1/auth/verify-email",
  "/api/v1/auth/2fa/verify",
];

// ── Request interceptor: proactive expiry check + attach token ────────────────
// The backend throws ExpiredJwtException (→ 500) instead of 401 when a token
// is expired. We detect expiry client-side BEFORE sending the request and
// refresh proactively so the backend never receives a stale token.
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = getCookie("accessToken");
    if (!token) return config;

    const expiry = getTokenExpiry(token);
    const isExpiredOrExpiring = expiry > 0 && expiry < Date.now() + 5_000;

    if (!isExpiredOrExpiring) {
      config.headers.Authorization = `Bearer ${token}`;
      return config;
    }

    // Token is expired/expiring — queue or start proactive refresh
    if (isRefreshing) {
      return new Promise<InternalAxiosRequestConfig>((res, rej) => {
        failedQueue.push({
          resolve: (newToken: string) => {
            config.headers.Authorization = `Bearer ${newToken}`;
            res(config);
          },
          reject: rej,
        });
      });
    }

    isRefreshing = true;
    try {
      const newToken = await executeRefresh();
      processQueue(null, newToken);
      config.headers.Authorization = `Bearer ${newToken}`;
      return config;
    } catch (err) {
      processQueue(err, null);
      useAuthStore.getState().logout();
      if (typeof window !== "undefined") window.location.href = "/login";
      return Promise.reject(
        err instanceof Error ? err : new Error("Session expirée"),
      );
    } finally {
      isRefreshing = false;
    }
  },
  (error: unknown) => Promise.reject(error),
);

// ── Response interceptor: refresh on 401, queue concurrent requests ──────────
apiClient.interceptors.response.use(
  (response) => {
    // Unwrap ApiResponse wrapper from monolithic backend
    if (
      response.data &&
      typeof response.data === "object" &&
      "success" in response.data &&
      "data" in response.data
    ) {
      if (response.data.success === true) {
        response.data = response.data.data;
      } else {
        return Promise.reject(
          new AxiosError(response.data.message || "API error"),
        );
      }
    }
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    const url = originalRequest?.url ?? "";
    const isAuthEndpoint = AUTH_ENDPOINTS_NO_REFRESH.some((ep) =>
      url.includes(ep),
    );

    // Skip refresh flow for auth endpoints OR non-401 errors OR already-retried.
    if (
      isAuthEndpoint ||
      error.response?.status !== 401 ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    // If already refreshing, queue this request
    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((newToken) => {
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const newToken = await executeRefresh();
      processQueue(null, newToken);
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      useAuthStore.getState().logout();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default apiClient;
