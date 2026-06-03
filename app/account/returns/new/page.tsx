"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { returnRequestSchema, type ReturnRequestFormData } from "@/lib/validations/return";
import { ordersApi } from "@/lib/api/orders.api";
import { parseApiError } from "@/lib/utils/error-handler";

export default function NewReturnPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { register, handleSubmit, watch, formState: { errors } } = useForm<ReturnRequestFormData>({
    resolver: zodResolver(returnRequestSchema),
    mode: "onChange",
  });

  const formValues = watch();

  const onSubmit = async (data: ReturnRequestFormData) => {
    setLoading(true);
    setError("");
    try {
      await ordersApi.requestReturn(data);
      router.push("/account/returns");
    } catch (err: unknown) {
      setError(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/account/returns" className="inline-flex items-center justify-center size-8 rounded-md hover:bg-muted transition-colors"><ArrowLeft className="size-4" aria-hidden="true" /></Link>
        <h1 className="text-2xl font-bold">Demande de retour</h1>
      </div>
      {error && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 mb-4 text-sm" role="alert">{error}</div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField
          id="orderId"
          label="Numéro de commande"
          placeholder="ORD-..."
          error={errors.orderId?.message}
          isValid={!!formValues.orderId && !errors.orderId}
          showSuccess
          {...register("orderId")}
        />

        <div className="space-y-1.5">
          <label htmlFor="reason" className="text-sm font-medium">Motif</label>
          <select
            id="reason"
            aria-invalid={!!errors.reason}
            className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
            {...register("reason")}
          >
            <option value="">Sélectionner</option>
            <option value="defective">Produit défectueux</option>
            <option value="wrong_item">Mauvais article reçu</option>
            <option value="not_as_described">Non conforme à la description</option>
            <option value="changed_mind">Changement d&apos;avis</option>
          </select>
          {errors.reason && <p role="alert" className="text-xs text-destructive">{errors.reason.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="description" className="text-sm font-medium">Description</label>
          <textarea
            id="description"
            rows={4}
            placeholder="Décrivez le problème..."
            aria-invalid={!!errors.description}
            className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive"
            {...register("description")}
          />
          {errors.description && <p role="alert" className="text-xs text-destructive">{errors.description.message}</p>}
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="ghost" render={<Link href="/account/returns" />}>Annuler</Button>
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <><Send className="size-4" aria-hidden="true" /> Soumettre</>}
          </Button>
        </div>
      </form>
    </div>
  );
}
