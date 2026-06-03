"use client";

import { useState } from "react";
import { Shield, Lock, Smartphone, Monitor, LogOut } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SecurityPage() {
  const user = useAuthStore((s) => s.user);
  const [show2FASetup, setShow2FASetup] = useState(false);

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Sécurité</h1>

      {/* Password change */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center gap-3 mb-4">
          <Lock className="size-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Mot de passe</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Modifiez votre mot de passe régulièrement pour renforcer la sécurité de votre compte.
        </p>
        <div className="space-y-3">
          <div className="space-y-1">
            <Label className="text-sm">Mot de passe actuel</Label>
            <Input type="password" />
          </div>
          <div className="space-y-1">
            <Label className="text-sm">Nouveau mot de passe</Label>
            <Input type="password" />
          </div>
          <div className="space-y-1">
            <Label className="text-sm">Confirmer</Label>
            <Input type="password" />
          </div>
          <Button size="sm">Modifier le mot de passe</Button>
        </div>
      </div>

      {/* 2FA */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Smartphone className="size-5 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-semibold">Authentification à deux facteurs</h2>
              <p className="text-sm text-muted-foreground">
                {user?.twoFactorEnabled ? "Activée" : "Désactivée"}
              </p>
            </div>
          </div>
          <Button
            variant={user?.twoFactorEnabled ? "outline" : "default"}
            size="sm"
            className={user?.twoFactorEnabled ? "text-destructive border-destructive hover:bg-destructive/10" : ""}
            onClick={() => setShow2FASetup(!show2FASetup)}
          >
            {user?.twoFactorEnabled ? "Désactiver" : "Activer"}
          </Button>
        </div>
      </div>

      {/* Active sessions */}
      <div className="rounded-xl bg-card text-card-foreground border shadow-sm p-5">
        <div className="flex items-center gap-3 mb-4">
          <Monitor className="size-5 text-primary" aria-hidden="true" />
          <h2 className="font-semibold">Sessions actives</h2>
        </div>
        <div className="space-y-3">
          {[
            { device: "Chrome — Linux", location: "Dakar, Sénégal", current: true, lastActive: "Maintenant" },
            { device: "Safari — iPhone 14", location: "Dakar, Sénégal", current: false, lastActive: "Il y a 2h" },
          ].map((session, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div className="flex items-center gap-3">
                <Monitor className="size-4 text-foreground/40" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium">
                    {session.device}
                    {session.current && <span className="inline-flex items-center rounded-full bg-success text-success-foreground text-[10px] font-medium px-1.5 py-0.5 ml-2">Actuelle</span>}
                  </p>
                  <p className="text-xs text-foreground/40">{session.location} — {session.lastActive}</p>
                </div>
              </div>
              {!session.current && (
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive gap-1">
                  <LogOut className="size-3" aria-hidden="true" /> Révoquer
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
