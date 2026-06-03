"use client";

import { type FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import type { OAuthProvider } from "@/types/auth.types";

interface OAuthButtonsProps {
  className?: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

const OAUTH_CONFIG = {
  google: {
    clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "",
    redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/auth/oauth/callback`,
    scope: "openid email profile",
    authUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    icon: Icons.google,
    label: "Continuer avec Google",
  },
  facebook: {
    clientId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || "",
    redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/auth/oauth/callback`,
    scope: "email,public_profile",
    authUrl: "https://www.facebook.com/v18.0/dialog/oauth",
    icon: Icons.facebook,
    label: "Continuer avec Facebook",
  },
  github: {
    clientId: process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID || "",
    redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/auth/oauth/callback`,
    scope: "read:user user:email",
    authUrl: "https://github.com/login/oauth/authorize",
    icon: Icons.github,
    label: "Continuer avec GitHub",
  },
} as const;

const OAuthButtons: FC<OAuthButtonsProps> = ({
  className,
  onSuccess,
  onError,
}) => {
  const [isLoading, setIsLoading] = useState<OAuthProvider | null>(null);

  const handleOAuthLogin = (provider: OAuthProvider) => {
    try {
      setIsLoading(provider);
      const config = OAUTH_CONFIG[provider];

      if (!config.clientId) {
        throw new Error(`${provider} client ID not configured`);
      }

      const params = new URLSearchParams({
        client_id: config.clientId,
        redirect_uri: config.redirectUri,
        scope: config.scope,
        response_type: "code",
        state: JSON.stringify({ provider, timestamp: Date.now() }),
      });

      const authUrl = `${config.authUrl}?${params.toString()}`;
      window.location.href = authUrl;
    } catch (error) {
      setIsLoading(null);
      onError?.(
        error instanceof Error ? error : new Error("OAuth initialization failed"),
      );
    }
  };

  return (
    <div className={cn("grid gap-3", className)}>
      {(Object.keys(OAUTH_CONFIG) as OAuthProvider[]).map((provider) => {
        const config = OAUTH_CONFIG[provider];
        const Icon = config.icon;
        const isProviderLoading = isLoading === provider;

        return (
          <Button
            key={provider}
            type="button"
            variant="outline"
            disabled={!!isLoading}
            onClick={() => handleOAuthLogin(provider)}
            className="w-full"
          >
            {isProviderLoading ? (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Icon className="mr-2 h-4 w-4" />
            )}
            {config.label}
          </Button>
        );
      })}
    </div>
  );
};

export { OAuthButtons };
export type { OAuthButtonsProps };
