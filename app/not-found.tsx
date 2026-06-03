"use client";

import Link from "next/link";
import { Home, Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-background to-muted/50">
      <div className="text-center max-w-lg">
        {/* Illustration */}
        <div className="relative inline-block mb-8">
          <h1 className="text-[10rem] font-extrabold leading-none text-gradient select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="size-20 rounded-full bg-background shadow-lg flex items-center justify-center">
              <Search className="size-8 text-primary" aria-hidden="true" />
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-3">Page introuvable</h2>
        <p className="text-foreground/60 mb-8 max-w-sm mx-auto">
          La page que vous recherchez n&apos;existe pas, a été déplacée ou est temporairement indisponible.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button render={<Link href="/" />}><Home className="size-4" aria-hidden="true" /> Retour à l&apos;accueil</Button>
          <Button variant="ghost" onClick={() => history.back()}><ArrowLeft className="size-4" aria-hidden="true" /> Page précédente</Button>
        </div>
      </div>
    </div>
  );
}
