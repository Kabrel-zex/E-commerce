"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authApi } from "@/lib/api/auth.api";
import { Icons } from "@/components/ui/icons";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { OAuthProvider } from "@/types/auth.types";

export default function OAuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const code = searchParams.get("code");
        const state = searchParams.get("state");
        const errorParam = searchParams.get("error");

        if (errorParam) {
          throw new Error(
            `OAuth error: ${searchParams.get("error_description") || errorParam}`,
          );
        }

        if (!code || !state) {
          throw new Error("Missing authorization code or state");
        }

        const { provider } = JSON.parse(state) as {
          provider: OAuthProvider;
          timestamp: number;
        };

        let response;
        switch (provider) {
          case "google":
            response = await authApi.googleCallback(code);
            break;
          case "facebook":
            response = await authApi.facebookCallback(code);
            break;
          case "github":
            response = await authApi.githubCallback(code);
            break;
          default:
            throw new Error(`Unknown provider: ${provider}`);
        }

        if (response.data) {
          const { accessToken, refreshToken, user } = response.data;

          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
          localStorage.setItem("user", JSON.stringify(user));

          const redirectUrl = sessionStorage.getItem("oauth_redirect") || "/";
          sessionStorage.removeItem("oauth_redirect");

          router.push(redirectUrl);
        } else {
          throw new Error("Invalid response from server");
        }
      } catch (err) {
        console.error("OAuth callback error:", err);
        setError(
          err instanceof Error ? err.message : "Authentication failed",
        );
      }
    };

    handleCallback();
  }, [searchParams, router]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md space-y-4">
          <Alert variant="destructive">
            <Icons.alertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <button
            onClick={() => router.push("/login")}
            className="w-full rounded-md bg-primary px-4 py-2 text-white hover:bg-primary/90"
          >
            Retour à la connexion
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <Icons.spinner className="mx-auto h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-sm text-muted-foreground">
          Authentification en cours...
        </p>
      </div>
    </div>
  );
}
