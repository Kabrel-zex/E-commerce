"use client";

import { cn } from "@/lib/utils";

interface FormProgressProps {
  totalFields: number;
  completedFields: number;
  requiredFields?: number;
  showPercentage?: boolean;
  showFieldCount?: boolean;
  className?: string;
}

export function FormProgress({
  totalFields,
  completedFields,
  requiredFields,
  showPercentage = true,
  showFieldCount = true,
  className,
}: FormProgressProps) {
  const percentage = Math.round((completedFields / totalFields) * 100);
  const isComplete = completedFields === totalFields;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-muted-foreground">
          Progression du formulaire
        </span>
        {showPercentage && (
          <span
            className={cn(
              "font-semibold",
              isComplete ? "text-green-600" : "text-primary"
            )}
          >
            {percentage}%
          </span>
        )}
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full transition-all duration-500 ease-out",
            isComplete ? "bg-green-500" : "bg-primary"
          )}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Formulaire complété à ${percentage}%`}
        />
      </div>

      {showFieldCount && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {completedFields} / {totalFields} champs complétés
          </span>
          {requiredFields && (
            <span>
              {requiredFields} requis
            </span>
          )}
        </div>
      )}
    </div>
  );
}
