"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InvoiceDetailPage() {
  const { invoiceId } = useParams<{ invoiceId: string }>();
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/invoices" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Facture {invoiceId}</h1></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-4 p-5"><div className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-muted-foreground">Montant HT</p><p className="font-medium">1 250 000 FCFA</p></div><div><p className="text-muted-foreground">TVA (20%)</p><p className="font-medium">250 000 FCFA</p></div><div><p className="text-muted-foreground">Total TTC</p><p className="font-bold text-primary">1 500 000 FCFA</p></div><div><p className="text-muted-foreground">Échéance</p><p className="font-medium">15/05/2025</p></div></div></div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-4 p-5 text-center"><FileText className="size-16 text-muted-foreground/10 mx-auto mb-2" aria-hidden="true" /><p className="text-sm text-muted-foreground">Aperçu PDF FacturX</p></div>
      <div className="flex gap-3"><Button size="sm"><Download className="size-4" aria-hidden="true" /> Télécharger PDF</Button><Button variant="outline" size="sm"><Download className="size-4" aria-hidden="true" /> Télécharger XML</Button></div>
    </div>
  );
}
