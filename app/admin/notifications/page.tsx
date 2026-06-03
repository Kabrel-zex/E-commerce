"use client";
import { Bell, Send, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SENT = [
  { id: "1", title: "Maintenance prévue", target: "Tous les utilisateurs", date: "24/04/2025", read: "85%" },
  { id: "2", title: "Nouvelle fonctionnalité B2B", target: "Entreprises B2B", date: "20/04/2025", read: "62%" },
];

export default function AdminNotificationsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Notifications</h1><Button size="sm"><Plus className="size-4" aria-hidden="true" /> Nouvelle notification</Button></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <h2 className="font-semibold mb-4">Envoyer une notification</h2>
        <form className="space-y-3">
          <div className="space-y-1"><Label>Titre</Label><Input type="text" /></div>
          <div className="space-y-1"><Label>Message</Label><textarea className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" rows={3} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1"><Label>Cible</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Tous les utilisateurs</option><option>Clients B2C</option><option>Entreprises B2B</option><option>Vendeurs</option></select></div>
            <div className="space-y-1"><Label>Canal</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>Push + Email</option><option>Push uniquement</option><option>Email uniquement</option></select></div>
          </div>
          <div className="flex justify-end"><Button type="submit"><Send className="size-4" aria-hidden="true" /> Envoyer</Button></div>
        </form>
      </div>
      <h2 className="font-semibold mb-3">Historique</h2>
      <div className="overflow-x-auto rounded-xl border bg-card text-card-foreground shadow-sm"><table className="w-full text-sm"><thead className="border-b bg-muted/50"><tr><th className="text-left px-4 py-3 font-medium">Titre</th><th className="text-left px-4 py-3 font-medium">Cible</th><th className="text-left px-4 py-3 font-medium">Date</th><th className="text-left px-4 py-3 font-medium">Taux de lecture</th></tr></thead><tbody>
        {SENT.map((n) => (<tr key={n.id} className="border-b last:border-0"><td className="flex items-center gap-2 px-4 py-3"><Bell className="size-4 text-primary" aria-hidden="true" /><span className="text-sm">{n.title}</span></td><td className="text-sm px-4 py-3">{n.target}</td><td className="text-sm px-4 py-3">{n.date}</td><td className="font-semibold px-4 py-3">{n.read}</td></tr>))}
      </tbody></table></div>
    </div>
  );
}
