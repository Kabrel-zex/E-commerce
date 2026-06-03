"use client";
import { Lock } from "lucide-react";

export default function PrivateCatalogPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Catalogues privés</h1>
      <div className="text-center py-16">
        <Lock className="size-12 text-muted-foreground/20 mx-auto mb-4" aria-hidden="true" />
        <p className="text-muted-foreground mb-2">Aucun catalogue privé disponible</p>
        <p className="text-sm text-muted-foreground/70">Contactez vos fournisseurs pour obtenir un accès.</p>
      </div>
    </div>
  );
}
