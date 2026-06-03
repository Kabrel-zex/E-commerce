"use client";
import Link from "next/link";
import { RotateCcw, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ReturnsPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Mes retours</h1>
        <Button size="sm" render={<Link href="/account/returns/new" />}><Plus className="size-4" aria-hidden="true" /> Demander un retour</Button>
      </div>
      <div className="text-center py-16">
        <RotateCcw className="size-12 text-foreground/20 mx-auto mb-4" aria-hidden="true" />
        <p className="text-foreground/50 mb-4">Aucune demande de retour</p>
        <Button variant="outline" size="sm" render={<Link href="/account/orders" />}>Voir mes commandes</Button>
      </div>
    </div>
  );
}
