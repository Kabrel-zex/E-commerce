import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckoutStep = "address" | "shipping" | "payment" | "confirmation";

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: "address", label: "Adresse" },
  { id: "shipping", label: "Livraison" },
  { id: "payment", label: "Paiement" },
  { id: "confirmation", label: "Confirmation" },
];

interface CheckoutStepperProps {
  current: CheckoutStep;
  className?: string;
}

export function CheckoutStepper({ current, className }: CheckoutStepperProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === current);

  return (
    <ol
      aria-label="Étapes du checkout"
      className={cn("flex items-center w-full mb-8", className)}
    >
      {STEPS.map((step, index) => {
        const isDone = index < currentIndex;
        const isActive = index === currentIndex;
        return (
          <li
            key={step.id}
            className={cn(
              "flex items-center",
              index !== STEPS.length - 1 && "flex-1",
            )}
          >
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <span
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "flex items-center justify-center size-8 rounded-full border-2 text-sm font-semibold transition-colors",
                  isDone &&
                    "bg-primary text-primary-foreground border-primary",
                  isActive &&
                    "bg-primary/10 text-primary border-primary",
                  !isDone &&
                    !isActive &&
                    "bg-background text-muted-foreground border-border",
                )}
              >
                {isDone ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "text-xs font-medium whitespace-nowrap",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {step.label}
              </span>
            </div>
            {index !== STEPS.length - 1 && (
              <div
                aria-hidden="true"
                className={cn(
                  "flex-1 h-0.5 mx-2 -mt-5 transition-colors",
                  isDone ? "bg-primary" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
