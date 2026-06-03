"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function EditAddressPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/account/addresses" className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted transition-colors"><ArrowLeft className="size-4" aria-hidden="true" /></Link>
        <h1 className="text-2xl font-bold">Modifier l&apos;adresse</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-4">ID: {id}</p>
      <div className="space-y-4">
        <div className="space-y-1">
          <Label>Adresse</Label>
          <Input type="text" defaultValue="12 Rue de la Paix" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label>Ville</Label>
            <Input type="text" defaultValue="Dakar" />
          </div>
          <div className="space-y-1">
            <Label>Code postal</Label>
            <Input type="text" defaultValue="10000" />
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" render={<Link href="/account/addresses" />}>Annuler</Button>
          <Button><Save className="size-4" aria-hidden="true" /> Enregistrer</Button>
        </div>
      </div>
    </div>
  );
}
