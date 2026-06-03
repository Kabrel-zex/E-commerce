"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Star,
  Edit,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface AddressDetail {
  id: string;
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
  label?: string;
}

// TODO: replace with real fetch from /api/v1/users/me/addresses/{id}
const MOCK_ADDRESS: AddressDetail = {
  id: "1",
  firstName: "Jean",
  lastName: "Dupont",
  addressLine1: "12 Rue de la Paix",
  addressLine2: "Appartement 4B",
  city: "Dakar",
  postalCode: "10000",
  country: "Sénégal",
  phone: "+221 77 123 45 67",
  isDefault: true,
  label: "Domicile",
};

export default function AddressDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const addr = MOCK_ADDRESS;

  const handleDelete = () => {
    if (confirm("Supprimer cette adresse ?")) {
      // TODO: DELETE /api/v1/users/me/addresses/{id}
      router.push("/account/addresses");
    }
  };

  const handleSetDefault = () => {
    // TODO: PATCH /api/v1/users/me/addresses/{id}/default
    console.info("Set default", id);
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/account/addresses"
          className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted transition-colors"
          aria-label="Retour"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">Détail de l&apos;adresse</h1>
          {addr.label && (
            <p className="text-sm text-muted-foreground">{addr.label}</p>
          )}
        </div>
        {addr.isDefault && (
          <span className="inline-flex items-center gap-1 rounded bg-primary text-primary-foreground text-xs font-medium px-2 py-0.5">
            <Star className="size-3" aria-hidden="true" /> Par défaut
          </span>
        )}
      </div>

      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-6 space-y-4">
        <div className="flex items-start gap-3">
          <MapPin className="size-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
          <div className="flex-1">
            <p className="font-semibold">
              {addr.firstName} {addr.lastName}
            </p>
            <p className="text-sm text-foreground/70 mt-1">
              {addr.addressLine1}
            </p>
            {addr.addressLine2 && (
              <p className="text-sm text-foreground/70">
                {addr.addressLine2}
              </p>
            )}
            <p className="text-sm text-foreground/70">
              {addr.postalCode} {addr.city}
            </p>
            <p className="text-sm text-foreground/70">{addr.country}</p>
          </div>
        </div>

        <div className="border-t border-border" />

        <div className="flex items-center gap-3">
          <Phone className="size-5 text-primary shrink-0" aria-hidden="true" />
          <p className="text-sm">{addr.phone}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-6">
        <div className="flex gap-2">
          <Button size="sm" render={<Link href={`/account/addresses/${id}/edit`} />}>
            <Edit className="size-4" aria-hidden="true" /> Modifier
          </Button>
          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={handleDelete}>
            <Trash2 className="size-4" aria-hidden="true" /> Supprimer
          </Button>
        </div>
        {!addr.isDefault && (
          <Button variant="outline" size="sm" onClick={handleSetDefault}>
            <CheckCircle2 className="size-4" aria-hidden="true" /> Définir par défaut
          </Button>
        )}
      </div>

      <p className="text-xs text-foreground/40 mt-6">ID : {id}</p>
    </div>
  );
}
