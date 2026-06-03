"use client";
import Link from "next/link";
import { Plus, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RecurringOrdersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Commandes récurrentes</h1><Button size="sm" render={<Link href="/b2b/recurring-orders/new" />}><Plus className="size-4" aria-hidden="true" /> Créer un modèle</Button></div>
      <div className="text-center py-16"><RefreshCw className="size-12 text-muted-foreground/20 mx-auto mb-4" aria-hidden="true" /><p className="text-muted-foreground">Aucune commande récurrente configurée</p></div>
    </div>
  );
}
