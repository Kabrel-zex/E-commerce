import axios, { AxiosError } from "axios";

export interface AppError {
  message: string;
  status?: number;
  code?: string;
  details?: Record<string, string[]>;
  /** True when the response was a gateway fallback (circuit breaker open / service down). */
  isGatewayFallback?: boolean;
  /** True when no response was received at all (network error / CORS / DNS). */
  isNetworkError?: boolean;
}

/**
 * Backend responses come in three flavours:
 *   1. Spring Boot ProblemDetail  →  { type, title, status, detail, instance }
 *   2. Gateway fallback (503)     →  { service, status, message, timestamp, path }
 *   3. Validation envelope        →  { message, errors: { field: [msg] } }
 * This parser normalises all three into a single {@link AppError}.
 */
export function parseApiError(error: unknown): AppError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<Record<string, unknown>>;
    const status = axiosError.response?.status;
    const data = axiosError.response?.data;

    // No response at all → network error (CORS, DNS, server down, timeout)
    if (!axiosError.response) {
      return {
        message:
          axiosError.code === "ECONNABORTED"
            ? "Délai d'attente dépassé. Vérifiez votre connexion."
            : "Impossible de joindre le serveur. Vérifiez votre connexion.",
        isNetworkError: true,
      };
    }

    // Gateway fallback (Spring Cloud Gateway circuit breaker)
    if (
      data &&
      typeof data === "object" &&
      "service" in data &&
      "status" in data &&
      data.status === "SERVICE_UNAVAILABLE"
    ) {
      const service = String(data.service ?? "service");
      return {
        message: `Service ${service} momentanément indisponible. Réessayez dans quelques secondes.`,
        status,
        isGatewayFallback: true,
      };
    }

    // Extract message in priority order: ProblemDetail.detail > message > title
    const detail =
      (data?.detail as string | undefined) ??
      (data?.message as string | undefined) ??
      (data?.title as string | undefined);

    if (status === 401) {
      return {
        message: detail ?? "Identifiants invalides ou session expirée.",
        status,
      };
    }
    if (status === 403) {
      return { message: detail ?? "Accès non autorisé.", status };
    }
    if (status === 404) {
      return { message: detail ?? "Ressource introuvable.", status };
    }
    if (status === 409) {
      return {
        message: detail ?? "Conflit. La ressource existe déjà.",
        status,
      };
    }
    if (status === 422 && data?.errors) {
      return {
        message: detail ?? "Erreurs de validation.",
        status,
        details: data.errors as Record<string, string[]>,
      };
    }
    if (status && status >= 500) {
      return {
        message: detail ?? "Erreur serveur. Veuillez réessayer plus tard.",
        status,
      };
    }

    return {
      message: detail ?? "Une erreur est survenue.",
      status,
    };
  }

  if (error instanceof Error) {
    return { message: error.message };
  }

  return { message: "Une erreur inattendue est survenue." };
}
