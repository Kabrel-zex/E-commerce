"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  return (
    <div className="max-w-5xl">
      <h1 className="text-2xl font-bold mb-6">Liste de souhaits</h1>
      <div className="text-center py-16">
        <Heart className="size-12 text-foreground/20 mx-auto mb-4" aria-hidden="true" />
        <p className="text-foreground/50 mb-4">Votre liste de souhaits est vide</p>
        <Button size="sm" render={<Link href="/products" />}>Découvrir les produits</Button>
      </div>
    </div>
  );
}
