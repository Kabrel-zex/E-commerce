"use client";
import { Eye, ShoppingCart, Star } from "lucide-react";

const TOP_PRODUCTS = [
  { name: "Smartphone X Pro", views: 1250, sales: 45, rating: 4.8 },
  { name: "Casque Bluetooth", views: 890, sales: 32, rating: 4.5 },
  { name: "Chargeur USB-C", views: 650, sales: 120, rating: 4.2 },
];

export default function ProductAnalyticsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Performance produits</h1>
      <div className="overflow-x-auto"><table className="table"><thead><tr><th>Produit</th><th><Eye className="w-4 h-4 inline mr-1" />Vues</th><th><ShoppingCart className="w-4 h-4 inline mr-1" />Ventes</th><th>Taux conv.</th><th><Star className="w-4 h-4 inline mr-1" />Note</th></tr></thead><tbody>
        {TOP_PRODUCTS.map((p, i) => (<tr key={i}><td className="font-medium text-sm">{p.name}</td><td>{p.views}</td><td>{p.sales}</td><td className="text-primary font-semibold">{((p.sales / p.views) * 100).toFixed(1)}%</td><td><span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />{p.rating}</span></td></tr>))}
      </tbody></table></div>
    </div>
  );
}
