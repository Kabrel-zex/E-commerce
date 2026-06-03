"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn, AlertCircle, Mail, Lock } from "lucide-react";

import { useAuthStore } from "@/stores/auth.store";
import { authApi } from "@/lib/api/auth.api";
import { parseApiError } from "@/lib/utils/error-handler";
import { loginSchema, type LoginFormData } from "@/lib/validations/auth.schema";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { PasswordInput } from "@/components/ui/password-input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { User } from "@/types/auth.types";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: typeof window !== "undefined" ? localStorage.getItem("remembered-email") || "" : "",
    },
  });

  const formValues = watch();

  const onSubmit = async (data: LoginFormData) => {
    setError("");
    setLoading(true);
    try {
      // Mémoriser l'email si demandé
      if (rememberMe) {
        localStorage.setItem("remembered-email", data.email);
      } else {
        localStorage.removeItem("remembered-email");
      }

      const res = await authApi.login(data);
      const auth = res.data;

      // Defensive check — gateway fallback or malformed payload
      if (!auth?.accessToken || !auth?.user) {
        setError(
          "Réponse invalide du serveur. Le service d'authentification est peut-être indisponible.",
        );
        return;
      }

      setAuth(auth.user, auth.accessToken, auth.refreshToken, auth.expiresIn);

      const role = auth.user.role;
      const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
      router.push(
        callbackUrl ||
        (role === "VENDOR"
          ? "/seller"
          : role === "ADMIN" || role === "SUPER_ADMIN"
            ? "/admin"
            : role === "B2B_BUYER"
              ? "/b2b"
              : "/account"),
      );
    } catch (err: unknown) {
      const parsed = parseApiError(err);
      const msg = parsed.message?.toLowerCase() || "";

      // Email-not-verified flow
      if (
        msg.includes("not verified") ||
        msg.includes("non vérifié") ||
        msg.includes("email not verified")
      ) {
        router.push(`/verify-email?email=${encodeURIComponent(data.email)}`);
        return;
      }

      setError(parsed.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
          <LogIn className="size-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold">Bon retour&nbsp;!</h1>
        <p className="text-muted-foreground text-balance text-sm">
          Connectez-vous à votre compte ShopConnect
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="size-4" />
          <AlertTitle>Connexion impossible</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-5"
        noValidate
        method="post"
        aria-busy={loading || isSubmitting}
      >
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="nom@exemple.com"
          icon={<Mail className="size-4" />}
          error={errors.email?.message}
          showSuccess
          isValid={!!formValues.email && !errors.email}
          {...register("email")}
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium">Mot de passe</label>
            <Link
              href="/forgot-password"
              className="text-primary text-xs underline-offset-4 hover:underline"
            >
              Oublié&nbsp;?
            </Link>
          </div>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            error={errors.password?.message}
            value={formValues.password || ""}
            {...register("password")}
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="rememberMe"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="size-4 rounded border-input"
          />
          <label htmlFor="rememberMe" className="text-sm text-muted-foreground cursor-pointer">
            Se souvenir de moi
          </label>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={loading || isSubmitting}
        >
          {loading || isSubmitting ? (
            <>
              <span className="inline-block size-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
              Connexion...
            </>
          ) : (
            <>
              <LogIn className="size-4 mr-2" />
              Se connecter
            </>
          )}
        </Button>
      </form>

      <Separator />

      <div className="text-center text-sm">
        <span className="text-muted-foreground">Pas encore de compte ?</span>{" "}
        <Link href="/register" className="text-primary hover:underline font-medium">
          S'inscrire
        </Link>
      </div>
    </div>
  );
}
