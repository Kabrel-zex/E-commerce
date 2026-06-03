"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Ban, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminVendorDetailPage() {
  const { vendorId } = useParams<{ vendorId: string }>();
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/admin/vendors" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Vendeur #{vendorId}</h1></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5">
        <div className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-muted-foreground">Boutique</p><p className="font-medium">TechPro Store</p></div><div><p className="text-muted-foreground">Email</p><p className="font-medium">tech@store.sn</p></div><div><p className="text-muted-foreground">Inscrit le</p><p className="font-medium">10/01/2025</p></div><div><p className="text-muted-foreground">Commission</p><p className="font-medium">12%</p></div><div><p className="text-muted-foreground">Produits</p><p className="font-bold">45</p></div><div><p className="text-muted-foreground">Chiffre d&apos;affaires</p><p className="font-bold text-primary">2 500 000 FCFA</p></div></div>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5"><h2 className="font-semibold mb-3">Documents KYC</h2><div className="space-y-2"><div className="flex justify-between items-center p-2 bg-muted/50 rounded-lg"><span className="text-sm">Pièce d&apos;identité</span><span className="inline-flex items-center rounded-full bg-success/10 text-success text-xs font-medium px-2 py-0.5">Vérifié</span></div><div className="flex justify-between items-center p-2 bg-muted/50 rounded-lg"><span className="text-sm">Registre de commerce</span><span className="inline-flex items-center rounded-full bg-warning/10 text-warning text-xs font-medium px-2 py-0.5">En attente</span></div></div></div>
      <div className="flex gap-3"><Button size="sm" className="bg-success text-success-foreground hover:bg-success/90 gap-2"><CheckCircle className="size-4" aria-hidden="true" /> Approuver</Button><Button variant="outline" size="sm" className="text-warning border-warning hover:bg-warning/10 gap-2"><Ban className="size-4" aria-hidden="true" /> Suspendre</Button><Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive/10 gap-2"><Trash2 className="size-4" aria-hidden="true" /> Supprimer</Button></div>
    </div>
  );
}
