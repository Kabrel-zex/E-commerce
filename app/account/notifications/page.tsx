"use client";

import { Bell, CheckCheck, Package, CreditCard, Star } from "lucide-react";
import { formatDateTime } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";

const MOCK_NOTIFICATIONS = [
  { id: "1", type: "ORDER_SHIPPED", title: "Commande expédiée", message: "Votre commande ORD-20250425 a été expédiée.", read: false, createdAt: "2025-04-25T14:30:00Z", icon: Package },
  { id: "2", type: "PAYMENT_RECEIVED", title: "Paiement reçu", message: "Votre paiement de 15 000 FCFA a été confirmé.", read: true, createdAt: "2025-04-24T10:15:00Z", icon: CreditCard },
  { id: "3", type: "REVIEW_RECEIVED", title: "Nouvel avis", message: "Vous avez reçu un nouvel avis 5 étoiles.", read: true, createdAt: "2025-04-23T08:00:00Z", icon: Star },
];

export default function NotificationsPage() {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <Button variant="ghost" size="sm">
          <CheckCheck className="size-4" aria-hidden="true" /> Tout marquer comme lu
        </Button>
      </div>

      <div className="space-y-2">
        {MOCK_NOTIFICATIONS.map((notif) => (
          <div
            key={notif.id}
            className={`flex items-start gap-3 p-4 rounded-xl border transition-colors ${notif.read ? "border-border bg-background" : "border-primary/20 bg-primary/5"
              }`}
          >
            <div className={`size-9 rounded-lg flex items-center justify-center shrink-0 ${notif.read ? "bg-muted" : "bg-primary/10"}`}>
              <notif.icon className={`size-4 ${notif.read ? "text-foreground/40" : "text-primary"}`} aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${notif.read ? "text-muted-foreground" : "font-medium"}`}>{notif.title}</p>
              <p className="text-xs text-foreground/40 mt-0.5">{notif.message}</p>
              <p className="text-xs text-foreground/30 mt-1">{formatDateTime(notif.createdAt)}</p>
            </div>
            {!notif.read && <span className="size-2 rounded-full bg-primary shrink-0 mt-2" />}
          </div>
        ))}
      </div>
    </div>
  );
}
