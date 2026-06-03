"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function MemberDetailPage() {
  const { memberId } = useParams<{ memberId: string }>();
  return (
    <div className="max-w-lg">
      <div className="flex items-center gap-3 mb-6"><Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/b2b/team" />}><ArrowLeft className="size-4" aria-hidden="true" /></Button><h1 className="text-2xl font-bold">Membre #{memberId}</h1></div>
      <form className="space-y-4">
        <div className="space-y-1"><Label>Rôle</Label><select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><option>ADMIN</option><option>BUYER</option><option>VIEWER</option></select></div>
        <div className="space-y-1"><Label>Seuil d&apos;approbation (FCFA)</Label><input type="number" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" defaultValue={500000} /></div>
        <div className="flex justify-end gap-3"><Button type="submit"><Save className="size-4" aria-hidden="true" /> Enregistrer</Button><Button type="button" variant="outline" className="text-destructive border-destructive hover:bg-destructive/10">Retirer</Button></div>
      </form>
    </div>
  );
}
