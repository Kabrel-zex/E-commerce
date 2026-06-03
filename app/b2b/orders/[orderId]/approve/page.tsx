"use client";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ApproveOrderPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const router = useRouter();
  return (
    <div className="max-w-lg mx-auto text-center">
      <h1 className="text-2xl font-bold mb-4">Validation commande {orderId}</h1>
      <p className="text-sm text-foreground/60 mb-6">Cette commande nécessite votre approbation car elle dépasse le seuil autorisé.</p>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-5"><p className="text-sm">Montant: <strong>1 500 000 FCFA</strong></p><p className="text-sm">Seuil: <strong>1 000 000 FCFA</strong></p></div>
      <div className="flex justify-center gap-3">
        <Button className="bg-success text-success-foreground hover:bg-success/90 gap-2" onClick={() => router.push("/b2b/orders")}><CheckCircle className="size-4" aria-hidden="true" /> Approuver</Button>
        <Button variant="outline" className="text-destructive border-destructive hover:bg-destructive/10 gap-2" onClick={() => router.push("/b2b/orders")}><XCircle className="size-4" aria-hidden="true" /> Rejeter</Button>
      </div>
      <Button variant="ghost" size="sm" className="mt-4" render={<Link href={`/b2b/orders/${orderId}`} />}><ArrowLeft className="size-4" aria-hidden="true" /> Retour</Button>
    </div>
  );
}
