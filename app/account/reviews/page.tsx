"use client";

import { Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ReviewsPage() {
  return (
    <div className="max-w-5xl">
      <h1 className="text-2xl font-bold mb-6">Mes avis</h1>
      <div className="text-center py-16">
        <Star className="size-12 text-foreground/20 mx-auto mb-4" aria-hidden="true" />
        <p className="text-foreground/50 mb-4">Vous n&apos;avez pas encore donné d&apos;avis</p>
        <Button size="sm" render={<Link href="/account/orders" />}>Voir mes commandes</Button>
      </div>
    </div>
  );
}
