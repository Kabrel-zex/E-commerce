import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";
import { Input } from "./input";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  showSuccess?: boolean;
  isValid?: boolean;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, hint, icon, showSuccess, isValid, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <Label htmlFor={props.id}>{label}</Label>
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {icon}
            </div>
          )}
          <Input
            ref={ref}
            className={cn(
              icon && "pl-10",
              showSuccess && isValid && "pr-10 border-green-500",
              error && "border-destructive",
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${props.id}-error` : hint ? `${props.id}-hint` : undefined}
            {...props}
          />
          {showSuccess && isValid && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">
              <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>
        {error && (
          <p id={`${props.id}-error`} role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={`${props.id}-hint`} className="text-xs text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

FormField.displayName = "FormField";
