"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-background to-muted/50">
      <div className="text-center max-w-md">
        <div className="size-20 mx-auto mb-6 rounded-2xl bg-destructive/10 flex items-center justify-center">
          <AlertTriangle className="size-10 text-destructive" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Oups, une erreur est survenue</h1>
        <p className="text-foreground/60 mb-2">
          {error.message || "Une erreur inattendue s'est produite."}
        </p>
        {error.digest && (
          <p className="text-xs text-foreground/30 mb-6 font-mono">
            Code : {error.digest}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={reset}><RefreshCw className="size-4" aria-hidden="true" /> Réessayer</Button>
          <Button variant="ghost" render={<Link href="/" />}><Home className="size-4" aria-hidden="true" /> Accueil</Button>
        </div>
      </div>
    </div>
  );
}
