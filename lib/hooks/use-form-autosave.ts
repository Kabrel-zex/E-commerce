"use client";

import { useEffect, useRef, useState } from "react";
import { UseFormWatch } from "react-hook-form";

interface UseFormAutosaveOptions<T> {
  watch: UseFormWatch<T>;
  onSave: (data: T) => void | Promise<void>;
  debounceMs?: number;
  storageKey?: string;
  enabled?: boolean;
}

export function useFormAutosave<T extends Record<string, unknown>>({
  watch,
  onSave,
  debounceMs = 2000,
  storageKey,
  enabled = true,
}: UseFormAutosaveOptions<T>) {
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!enabled) return;

    const subscription = watch((data) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(async () => {
        setIsSaving(true);
        try {
          await onSave(data as T);
          setLastSaved(new Date());
          
          if (storageKey) {
            localStorage.setItem(storageKey, JSON.stringify(data));
          }
        } catch (error) {
          console.error("Erreur lors de la sauvegarde automatique:", error);
        } finally {
          setIsSaving(false);
        }
      }, debounceMs);
    });

    return () => {
      subscription.unsubscribe();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [watch, onSave, debounceMs, storageKey, enabled]);

  const loadDraft = (): T | null => {
    if (!storageKey) return null;
    
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  };

  const clearDraft = () => {
    if (storageKey) {
      localStorage.removeItem(storageKey);
    }
  };

  return {
    isSaving,
    lastSaved,
    loadDraft,
    clearDraft,
  };
}
