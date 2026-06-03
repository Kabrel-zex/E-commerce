"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Truck, Package, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const TRACKING_EVENTS = [
  { date: "25/04/2025 14:30", label: "Colis remis au transporteur", location: "Centre de tri Dakar", icon: Truck },
  { date: "25/04/2025 10:00", label: "Colis préparé", location: "Entrepôt vendeur", icon: Package },
  { date: "24/04/2025 16:45", label: "Commande confirmée", location: "", icon: CheckCircle2 },
];

export default function TrackingPage() {
  const { orderId } = useParams<{ orderId: string }>();
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href={`/account/orders/${orderId}`} className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted transition-colors"><ArrowLeft className="size-4" aria-hidden="true" /></Link>
        <h1 className="text-2xl font-bold">Suivi — {orderId}</h1>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <div className="h-48 bg-muted rounded-xl flex items-center justify-center text-foreground/30"><MapPin className="size-8 mr-2" aria-hidden="true" /> Carte de suivi (Google Maps / Leaflet)</div>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <h2 className="font-semibold mb-4">Historique</h2>
        <div className="space-y-4">
          {TRACKING_EVENTS.map((ev, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={`size-8 rounded-full flex items-center justify-center ${i === 0 ? "bg-primary/10 text-primary" : "bg-muted text-foreground/40"}`}><ev.icon className="size-4" aria-hidden="true" /></div>
                {i < TRACKING_EVENTS.length - 1 && <div className="w-px h-full bg-border mt-1" />}
              </div>
              <div className="pb-4">
                <p className={`text-sm ${i === 0 ? "font-semibold" : ""}`}>{ev.label}</p>
                {ev.location && <p className="text-xs text-muted-foreground">{ev.location}</p>}
                <p className="text-xs text-foreground/30 mt-0.5">{ev.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
