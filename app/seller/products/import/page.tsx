"use client";
import { Upload, FileSpreadsheet, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ImportProductsPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Import de produits</h1>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm mb-6 p-6">
        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
          <Upload className="size-10 text-foreground/20 mx-auto mb-3" aria-hidden="true" />
          <p className="font-semibold text-sm mb-1">Glissez votre fichier CSV ici</p>
          <p className="text-xs text-muted-foreground mb-4">ou cliquez pour sélectionner</p>
          <input type="file" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" accept=".csv,.xlsx" />
        </div>
      </div>
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <h2 className="font-semibold mb-3 flex items-center gap-2"><FileSpreadsheet className="size-5" aria-hidden="true" /> Format du fichier</h2>
        <p className="text-sm text-muted-foreground mb-3">Colonnes requises: nom, description, prix, stock, catégorie, images (URLs séparées par ;)</p>
        <Button variant="outline" size="sm" render={<Link href="#" />}><Download className="size-4" aria-hidden="true" /> Télécharger le modèle CSV</Button>
      </div>
    </div>
  );
}
