"use client";

import { useState } from "react";
import { MapPin, Plus, Edit, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AddressItem {
  id: string;
  firstName: string;
  lastName: string;
  addressLine1: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

const MOCK_ADDRESSES: AddressItem[] = [
  {
    id: "1",
    firstName: "Jean",
    lastName: "Dupont",
    addressLine1: "12 Rue de la Paix",
    city: "Dakar",
    postalCode: "10000",
    country: "Sénégal",
    phone: "+221 77 123 45 67",
    isDefault: true,
  },
];

export default function AddressesPage() {
  const [addresses] = useState<AddressItem[]>(MOCK_ADDRESSES);

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Mes adresses</h1>
        <Button size="sm"><Plus className="size-4" aria-hidden="true" /> Ajouter</Button>
      </div>

      <div className="space-y-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="rounded-xl bg-card text-card-foreground border shadow-sm p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{addr.firstName} {addr.lastName}</p>
                    {addr.isDefault && (
                      <span className="inline-flex items-center gap-1 rounded bg-primary text-primary-foreground text-[10px] font-medium px-1.5 py-0.5">
                        <Star className="size-2.5" aria-hidden="true" /> Par défaut
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{addr.addressLine1}</p>
                  <p className="text-sm text-muted-foreground">{addr.postalCode} {addr.city}, {addr.country}</p>
                  <p className="text-sm text-foreground/40 mt-1">{addr.phone}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" aria-label="Modifier"><Edit className="size-3.5" aria-hidden="true" /></Button>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" aria-label="Supprimer"><Trash2 className="size-3.5" aria-hidden="true" /></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
