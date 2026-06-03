"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Ban, CheckCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminUserDetailPage() {
  const { userId } = useParams<{ userId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/admin/users" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Utilisateur #{userId}</h1></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-3">Informations</h2>
          <div className="space-y-2 text-sm"><div className="flex justify-between"><span className="text-muted-foreground">Nom</span><span>Amadou Diallo</span></div><div className="flex justify-between"><span className="text-muted-foreground">Email</span><span>amadou@example.com</span></div><div className="flex justify-between"><span className="text-muted-foreground">Rôle</span><span className="inline-flex items-center rounded-full bg-primary/10 text-primary text-xs font-medium px-2 py-0.5">Client B2C</span></div><div className="flex justify-between"><span className="text-muted-foreground">Inscrit le</span><span>15/01/2025</span></div><div className="flex justify-between"><span className="text-muted-foreground">Dernière connexion</span><span>25/04/2025</span></div><div className="flex justify-between"><span className="text-muted-foreground">Statut</span><span className="inline-flex items-center rounded-full bg-success/10 text-success text-xs font-medium px-2 py-0.5">Actif</span></div></div>
        </div>
        <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
          <h2 className="font-semibold mb-3">Statistiques</h2>
          <div className="grid grid-cols-2 gap-3 text-center"><div className="p-3 bg-muted/50 rounded-lg"><p className="text-lg font-bold">12</p><p className="text-xs text-muted-foreground">Commandes</p></div><div className="p-3 bg-muted/50 rounded-lg"><p className="text-lg font-bold">450 000</p><p className="text-xs text-muted-foreground">Total dépensé (FCFA)</p></div></div>
        </div>
      </div>
      <div className="flex gap-3 mt-6">
        <Button variant="outline" size="sm"><Mail className="size-4" aria-hidden="true" /> Envoyer un email</Button>
        <Button variant="outline" size="sm" className="text-warning border-warning hover:bg-warning/10"><Ban className="size-4" aria-hidden="true" /> Suspendre</Button>
        <Button variant="outline" size="sm" className="text-success border-success hover:bg-success/10"><CheckCircle className="size-4" aria-hidden="true" /> Vérifier</Button>
      </div>
    </div>
  );
}
