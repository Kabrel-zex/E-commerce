"use client";
import { AlertTriangle } from "lucide-react";

const INVENTORY = [
  { id: "1", name: "Smartphone X Pro", sku: "SKU-001", stock: 150, threshold: 20, status: "ok" },
  { id: "2", name: "Casque Bluetooth", sku: "SKU-002", stock: 8, threshold: 15, status: "low" },
  { id: "3", name: "Chargeur USB-C", sku: "SKU-003", stock: 0, threshold: 10, status: "out" },
  { id: "4", name: "Coque protectrice", sku: "SKU-004", stock: 245, threshold: 30, status: "ok" },
];

export default function SellerInventoryPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Inventaire</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl bg-card text-card-foreground border p-4 text-center"><p className="text-2xl font-bold">4</p><p className="text-xs text-muted-foreground">Produits</p></div>
        <div className="rounded-xl bg-warning/10 border border-warning/20 p-4 text-center"><p className="text-2xl font-bold text-warning">1</p><p className="text-xs text-muted-foreground">Stock faible</p></div>
        <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4 text-center"><p className="text-2xl font-bold text-destructive">1</p><p className="text-xs text-muted-foreground">Rupture</p></div>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">Produit</th><th className="text-left px-4 py-3 font-medium">SKU</th><th className="text-left px-4 py-3 font-medium">Stock</th><th className="text-left px-4 py-3 font-medium">Seuil</th><th className="text-left px-4 py-3 font-medium">Statut</th><th className="text-left px-4 py-3 font-medium"></th></tr></thead><tbody>
        {INVENTORY.map((item) => (
          <tr key={item.id} className="border-b last:border-0">
            <td className="font-medium text-sm px-4 py-3">{item.name}</td>
            <td className="font-mono text-xs px-4 py-3">{item.sku}</td>
            <td className={item.status === "out" ? "text-destructive font-bold px-4 py-3" : item.status === "low" ? "text-warning font-bold px-4 py-3" : "px-4 py-3"}>{item.stock}</td>
            <td className="text-sm px-4 py-3">{item.threshold}</td>
            <td className="px-4 py-3">{item.status === "ok" ? <span className="inline-flex items-center rounded-full bg-success/10 text-success text-xs font-medium px-2 py-0.5">OK</span> : item.status === "low" ? <span className="inline-flex items-center rounded-full bg-warning/10 text-warning text-xs font-medium px-2 py-0.5 gap-1"><AlertTriangle className="size-3" aria-hidden="true" /> Faible</span> : <span className="inline-flex items-center rounded-full bg-destructive/10 text-destructive text-xs font-medium px-2 py-0.5">Rupture</span>}</td>
            <td className="px-4 py-3"><input type="number" className="flex h-7 w-20 rounded-md border border-input bg-transparent px-2 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" placeholder="Ajouter" /></td>
          </tr>
        ))}
      </tbody></table></div>
    </div>
  );
}
