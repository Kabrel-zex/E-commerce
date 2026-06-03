"use client";
import Link from "next/link";
import { Search, Eye, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const PRODUCTS = [
  { id: "1", name: "Smartphone X Pro", vendor: "TechPro", price: "25 000 FCFA", status: "active" },
  { id: "2", name: "Casque Bluetooth", vendor: "TechPro", price: "12 000 FCFA", status: "active" },
  { id: "3", name: "Produit suspect", vendor: "NewShop", price: "500 FCFA", status: "flagged" },
];

export default function AdminProductsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Produits</h1><div className="relative"><Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" /><Input type="text" className="pl-9" placeholder="Rechercher..." /></div></div>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">Produit</th><th className="text-left px-4 py-3 font-medium">Vendeur</th><th className="text-left px-4 py-3 font-medium">Prix</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
        {PRODUCTS.map((p) => (<tr key={p.id} className="border-b last:border-0"><td className="font-medium text-sm px-4 py-3">{p.name}</td><td className="text-sm px-4 py-3">{p.vendor}</td><td className="font-semibold text-sm px-4 py-3">{p.price}</td><td className="px-4 py-3">{p.status === "flagged" ? <span className="inline-flex items-center rounded-full bg-destructive/10 text-destructive text-xs font-medium px-2 py-0.5">Signalé</span> : <span className="inline-flex items-center rounded-full bg-success/10 text-success text-xs font-medium px-2 py-0.5">Actif</span>}</td><td className="px-4 py-3 flex gap-1"><Button variant="ghost" size="sm" render={<Link href={`/admin/products/${p.id}`} />}><Eye className="size-3" aria-hidden="true" /></Button><Button variant="ghost" size="sm" className="text-destructive"><Ban className="size-3" aria-hidden="true" /></Button></td></tr>))}
      </tbody></table></div>
    </div>
  );
}
