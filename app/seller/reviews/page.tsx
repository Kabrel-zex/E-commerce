"use client";
import { Star, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const REVIEWS = [
  { id: "1", product: "Smartphone X Pro", author: "Aminata D.", rating: 5, text: "Excellent produit, livraison rapide !", date: "24/04/2025", replied: true },
  { id: "2", product: "Casque Bluetooth", author: "Moussa N.", rating: 3, text: "Qualité correcte mais un peu fragile.", date: "22/04/2025", replied: false },
  { id: "3", product: "Chargeur USB-C", author: "Fatou S.", rating: 4, text: "Bon rapport qualité-prix.", date: "20/04/2025", replied: true },
];

export default function SellerReviewsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Avis clients</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-card text-card-foreground border p-4 text-center"><p className="text-2xl font-bold">4.2</p><div className="flex justify-center gap-0.5 mt-1">{[1, 2, 3, 4, 5].map(i => <Star key={i} className={`size-3 ${i <= 4 ? "text-yellow-500 fill-yellow-500" : "text-border"}`} aria-hidden="true" />)}</div><p className="text-xs text-muted-foreground mt-1">Note moyenne</p></div>
        <div className="rounded-xl bg-card text-card-foreground border p-4 text-center"><p className="text-2xl font-bold">156</p><p className="text-xs text-muted-foreground">Total avis</p></div>
        <div className="rounded-xl bg-card text-card-foreground border p-4 text-center"><p className="text-2xl font-bold text-success">87%</p><p className="text-xs text-muted-foreground">Taux de réponse</p></div>
      </div>
      <div className="space-y-3">
        {REVIEWS.map((r) => (
          <div key={r.id} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
            <div className="flex items-start justify-between">
              <div><div className="flex items-center gap-2 mb-1"><p className="font-semibold text-sm">{r.author}</p><div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(i => <Star key={i} className={`size-3 ${i <= r.rating ? "text-yellow-500 fill-yellow-500" : "text-border"}`} aria-hidden="true" />)}</div></div><p className="text-sm text-foreground/70">{r.text}</p><p className="text-xs text-foreground/30 mt-1">{r.product} — {r.date}</p></div>
              {!r.replied && <Button variant="outline" size="sm"><MessageSquare className="size-3" aria-hidden="true" /> Répondre</Button>}
              {r.replied && <span className="inline-flex items-center rounded-full bg-muted text-muted-foreground text-xs font-medium px-2 py-0.5">Répondu</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
