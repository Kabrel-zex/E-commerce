"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Package, Truck, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const STEPS = [
  { label: "Confirmée", icon: CheckCircle, done: true },
  { label: "En préparation", icon: Package, done: true },
  { label: "Expédiée", icon: Truck, done: false },
  { label: "Livrée", icon: CheckCircle, done: false },
];

export default function OrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/account/orders" className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted transition-colors"><ArrowLeft className="size-4" aria-hidden="true" /></Link>
        <h1 className="text-2xl font-bold">Commande {orderId}</h1>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <h2 className="font-semibold mb-4">Suivi de la commande</h2>
        <div className="flex items-center justify-between">
          {STEPS.map((step, i) => (
            <div key={i} className="flex flex-col items-center gap-1 flex-1">
              <div className={`size-10 rounded-full flex items-center justify-center ${step.done ? "bg-success/10 text-success" : "bg-muted text-foreground/30"}`}>
                <step.icon className="size-5" aria-hidden="true" />
              </div>
              <span className={`text-xs ${step.done ? "font-medium" : "text-foreground/40"}`}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <h2 className="font-semibold mb-4">Articles</h2>
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
            <div className="size-16 bg-muted rounded-lg shrink-0" />
            <div className="flex-1"><p className="font-medium text-sm">Produit exemple {i}</p><p className="text-xs text-muted-foreground">Qté: {i} × 15 000 FCFA</p></div>
            <p className="font-semibold text-sm">{(i * 15000).toLocaleString()} FCFA</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex justify-between text-sm"><span>Sous-total</span><span>30 000 FCFA</span></div>
        <div className="flex justify-between text-sm"><span>Livraison</span><span>2 500 FCFA</span></div>
        <div className="border-t my-2" />
        <div className="flex justify-between font-bold"><span>Total</span><span>32 500 FCFA</span></div>
      </div>
      <div className="mt-4">
        <Button variant="outline" size="sm" render={<Link href={`/account/orders/${orderId}/tracking`} />}>
          <Truck className="size-4" aria-hidden="true" /> Suivre en temps réel
        </Button>
      </div>
    </div>
  );
}
