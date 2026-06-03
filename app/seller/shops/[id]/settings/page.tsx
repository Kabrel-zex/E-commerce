"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Save, Store, Globe, Bell, Shield } from "lucide-react";
import { vendorApi } from "@/lib/api/vendor.api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useParams } from "next/navigation";

export default function ShopSettingsPage() {
  const { id } = useParams();
  const { data } = useQuery({
    queryKey: ["shop-settings", id],
    queryFn: () => vendorApi.shop(id as string).then((r) => r.data),
  });

  const shop = data ?? { name: "", slug: "", description: "", website: "", email: "", phone: "" };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="flex items-center gap-2">
        <Store className="size-5 text-primary" />
        <h2 className="text-xl font-semibold">Paramètres de la boutique</h2>
      </div>

      <div className="rounded-xl border bg-card p-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nom de la boutique</Label>
          <Input id="name" defaultValue={shop.name} placeholder="Nom" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" defaultValue={shop.slug} placeholder="mon-shop" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Input id="description" defaultValue={shop.description} placeholder="Description courte" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email de contact</Label>
          <Input id="email" type="email" defaultValue={shop.email} placeholder="contact@shop.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone</Label>
          <Input id="phone" defaultValue={shop.phone} placeholder="+225 00 00 00 00" />
        </div>
        <Button className="w-full sm:w-auto"><Save className="size-4 mr-1" /> Enregistrer</Button>
      </div>

      <div className="rounded-xl border bg-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="size-5 text-primary" />
          <h3 className="font-semibold">Visibilité</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Boutique publique</p>
            <p className="text-xs text-muted-foreground">Visible sur la marketplace</p>
          </div>
          <Switch defaultChecked />
        </div>
      </div>

      <div className="rounded-xl border bg-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Bell className="size-5 text-primary" />
          <h3 className="font-semibold">Notifications</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Nouvelles commandes</p>
            <p className="text-xs text-muted-foreground">Recevoir un email à chaque commande</p>
          </div>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Nouveaux avis</p>
            <p className="text-xs text-muted-foreground">Recevoir un email à chaque avis</p>
          </div>
          <Switch />
        </div>
      </div>

      <div className="rounded-xl border bg-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="size-5 text-primary" />
          <h3 className="font-semibold">Sécurité</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Double authentification</p>
            <p className="text-xs text-muted-foreground">Activer la 2FA pour la boutique</p>
          </div>
          <Switch />
        </div>
      </div>
    </div>
  );
}
