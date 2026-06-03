"use client";

import { useAuthStore } from "@/stores/auth.store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { User, Mail, Phone, Save, Camera, Loader2, Check } from "lucide-react";
import { authApi } from "@/lib/api/auth.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { profileSchema, type ProfileFormData } from "@/lib/validations/profile";
import { useFormAutosave } from "@/lib/hooks/use-form-autosave";

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, watch, formState: { errors, isDirty } } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phone: user?.phone || "",
    },
  });

  const formValues = watch();
  const { isSaving } = useFormAutosave({
    watch,
    onSave: async (data) => {
      if (isDirty) {
        try {
          await authApi.updateProfile(data);
        } catch (err) {
          console.error("Erreur sauvegarde auto:", err);
        }
      }
    },
    storageKey: "profile-draft",
    debounceMs: 3000,
  });

  const onSubmit = async (data: ProfileFormData) => {
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      const res = await authApi.updateProfile(data);
      setUser(res.data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Mon profil</h1>

      {/* Avatar */}
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-primary text-primary-foreground size-16 rounded-full flex items-center justify-center">
          <span className="text-xl">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </span>
        </div>
        <div>
          <p className="font-semibold">{user?.firstName} {user?.lastName}</p>
          <p className="text-sm text-foreground/50">{user?.email}</p>
          <Button variant="ghost" size="sm" className="mt-1">
            <Camera className="size-3" aria-hidden="true" /> Changer la photo
          </Button>
        </div>
      </div>

      {isSaving && (
        <div className="rounded-lg bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 mb-4 text-sm flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-blue-500 animate-pulse" />
          Sauvegarde automatique...
        </div>
      )}
      {success && (
        <div className="rounded-lg bg-green-50 border border-green-200 text-green-700 px-4 py-3 mb-4 text-sm flex items-center gap-2" role="alert">
          <Check className="size-4" />
          Profil mis à jour avec succès !
        </div>
      )}
      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 mb-4 text-sm" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="firstName"
            label="Prénom"
            icon={<User className="size-4" />}
            error={errors.firstName?.message}
            showSuccess
            isValid={!!formValues.firstName && !errors.firstName}
            {...register("firstName")}
          />
          <FormField
            id="lastName"
            label="Nom"
            icon={<User className="size-4" />}
            error={errors.lastName?.message}
            showSuccess
            isValid={!!formValues.lastName && !errors.lastName}
            {...register("lastName")}
          />
        </div>

        <FormField
          id="email"
          label="Email"
          type="email"
          icon={<Mail className="size-4" />}
          hint="L'email ne peut pas être modifié"
          disabled
          {...register("email")}
        />

        <FormField
          id="phone"
          label="Téléphone (optionnel)"
          type="tel"
          icon={<Phone className="size-4" />}
          placeholder="+221 XX XXX XX XX"
          error={errors.phone?.message}
          hint="Format international recommandé"
          {...register("phone")}
        />

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" disabled={loading || !isDirty}>
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin mr-2" />
                Enregistrement...
              </>
            ) : (
              <>
                <Save className="size-4 mr-2" />
                Enregistrer les modifications
              </>
            )}
          </Button>
          {isDirty && (
            <span className="text-sm text-muted-foreground">
              Modifications non enregistrées
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
