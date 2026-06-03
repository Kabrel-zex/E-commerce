"use client";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function InviteMemberPage() {
  return (
    <div className="max-w-lg">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/team" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Inviter un membre</h1></div>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Email</Label><input type="email" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" placeholder="email@entreprise.com" /></div>
        <div className="space-y-1"><Label>Rôle</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option value="BUYER">Acheteur</option><option value="VIEWER">Observateur</option></select></div>
        <div className="space-y-1"><Label>Seuil d&apos;approbation (FCFA)</Label><input type="number" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" placeholder="500000" /></div>
        <div className="flex justify-end gap-3"><Button variant="ghost" render={<Link href="/b2b/team" />}>Annuler</Button><Button type="submit"><Send className="size-4" aria-hidden="true" /> Envoyer</Button></div>
      </form>
    </div>
  );
}
