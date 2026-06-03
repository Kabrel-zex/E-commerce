"use client";

import { forwardRef, useState } from "react";
import { Eye, EyeOff, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "./input";
import { Label } from "./label";
import { Button } from "./button";

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
  showStrengthMeter?: boolean;
  showRequirements?: boolean;
  value?: string;
}

const passwordRequirements = [
  { regex: /.{8,}/, text: "Au moins 8 caractères" },
  { regex: /[A-Z]/, text: "Une lettre majuscule" },
  { regex: /[a-z]/, text: "Une lettre minuscule" },
  { regex: /[0-9]/, text: "Un chiffre" },
  { regex: /[^A-Za-z0-9]/, text: "Un caractère spécial" },
];

const getPasswordStrength = (password: string): { score: number; label: string; color: string } => {
  if (!password) return { score: 0, label: "", color: "" };
  
  const passed = passwordRequirements.filter(req => req.regex.test(password)).length;
  
  if (passed <= 2) return { score: 1, label: "Faible", color: "bg-red-500" };
  if (passed === 3) return { score: 2, label: "Moyen", color: "bg-orange-500" };
  if (passed === 4) return { score: 3, label: "Bon", color: "bg-yellow-500" };
  return { score: 4, label: "Fort", color: "bg-green-500" };
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, showStrengthMeter, showRequirements, value = "", className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const strength = getPasswordStrength(value);

    return (
      <div className="space-y-2">
        {label && <Label htmlFor={props.id}>{label}</Label>}
        
        <div className="relative">
          <Input
            ref={ref}
            type={showPassword ? "text" : "password"}
            className={cn("pr-10", error && "border-destructive", className)}
            aria-invalid={!!error}
            value={value}
            {...props}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className="size-4 text-muted-foreground" />
            ) : (
              <Eye className="size-4 text-muted-foreground" />
            )}
            <span className="sr-only">
              {showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            </span>
          </Button>
        </div>

        {showStrengthMeter && value && (
          <div className="space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    level <= strength.score ? strength.color : "bg-muted"
                  )}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Force: <span className="font-medium">{strength.label}</span>
            </p>
          </div>
        )}

        {showRequirements && (
          <ul className="space-y-1 text-xs">
            {passwordRequirements.map((req, index) => {
              const isValid = req.regex.test(value);
              return (
                <li
                  key={index}
                  className={cn(
                    "flex items-center gap-2 transition-colors",
                    isValid ? "text-green-600" : "text-muted-foreground"
                  )}
                >
                  {isValid ? (
                    <Check className="size-3" />
                  ) : (
                    <X className="size-3" />
                  )}
                  {req.text}
                </li>
              );
            })}
          </ul>
        )}

        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";
