"use client";
import { Star, Flag, Trash2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const REVIEWS = [
  { id: "1", product: "Smartphone X Pro", author: "Aminata D.", rating: 5, text: "Excellent !", flagged: false },
  { id: "2", product: "Casque Bluetooth", author: "Troll123", rating: 1, text: "Contenu inapproprié...", flagged: true },
  { id: "3", product: "Chargeur USB-C", author: "Moussa N.", rating: 4, text: "Très bien.", flagged: false },
];

export default function AdminReviewsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Modération des avis</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 text-center"><p className="text-2xl font-bold">1 245</p><p className="text-xs text-muted-foreground">Total avis</p></div>
        <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4 text-center"><p className="text-2xl font-bold text-destructive">3</p><p className="text-xs text-muted-foreground">Signalés</p></div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-4 text-center"><p className="text-2xl font-bold">4.1</p><p className="text-xs text-muted-foreground">Note moyenne</p></div>
      </div>
      <div className="space-y-3">
        {REVIEWS.map((r) => (
          <div key={r.id} className={`rounded-xl bg-card text-card-foreground border shadow-sm p-4 flex flex-row items-center justify-between ${r.flagged ? "border-destructive/30" : ""}`}>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1"><span className="font-medium text-sm">{r.author}</span><div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(i => <Star key={i} className={`size-3 ${i <= r.rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30"}`} aria-hidden="true" />)}</div>{r.flagged && <Flag className="size-3 text-destructive" aria-hidden="true" />}</div>
              <p className="text-sm text-foreground/70">{r.text}</p><p className="text-xs text-muted-foreground">{r.product}</p>
            </div>
            <div className="flex gap-1">{r.flagged && <Button size="sm" className="bg-success text-success-foreground hover:bg-success/90 gap-1"><CheckCircle className="size-3" aria-hidden="true" /> Approuver</Button>}<Button variant="ghost" size="sm" className="text-destructive gap-1"><Trash2 className="size-3" aria-hidden="true" /> Supprimer</Button></div>
          </div>
        ))}
      </div>
    </div>
  );
}
