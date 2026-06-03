"use client";
import { Monitor, Smartphone, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const SESSIONS = [
  { id: "1", device: "Chrome — Linux", ip: "192.168.1.10", location: "Dakar, Sénégal", current: true, lastActive: "Maintenant" },
  { id: "2", device: "Safari — iPhone 14", ip: "192.168.1.22", location: "Dakar, Sénégal", current: false, lastActive: "Il y a 2h" },
  { id: "3", device: "Firefox — Windows", ip: "41.82.XX.XX", location: "Thiès, Sénégal", current: false, lastActive: "Il y a 3 jours" },
];

export default function SessionsPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Sessions actives</h1>
      <div className="space-y-3">
        {SESSIONS.map((s) => (
          <div key={s.id} className="flex items-center justify-between p-4 rounded-xl border bg-card text-card-foreground">
            <div className="flex items-center gap-3">
              {s.device.includes("iPhone") ? <Smartphone className="size-5 text-foreground/40" aria-hidden="true" /> : <Monitor className="size-5 text-foreground/40" aria-hidden="true" />}
              <div>
                <p className="text-sm font-medium">{s.device} {s.current && <span className="inline-flex items-center rounded-full bg-success text-success-foreground text-[10px] font-medium px-1.5 py-0.5 ml-2">Actuelle</span>}</p>
                <p className="text-xs text-foreground/40">{s.ip} — {s.location} — {s.lastActive}</p>
              </div>
            </div>
            {!s.current && <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive gap-1"><LogOut className="size-3" aria-hidden="true" /> Révoquer</Button>}
          </div>
        ))}
      </div>
      <Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive/10 mt-6">Révoquer toutes les autres sessions</Button>
    </div>
  );
}
