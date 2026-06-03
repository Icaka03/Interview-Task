"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
interface ProviderFilterProps {
  providers: string[];
  selectedProvider: string | null;
  onChange: (provider: string | null) => void;
  className?: string;
}

// BONUS: Implement ProviderFilter component
// This component should:
// 1. Display a horizontal scrollable list of provider chips/buttons
// 2. Support single-select (click to select, click again to deselect)
// 3. Highlight selected provider

export function ProviderFilter({ providers, selectedProvider, onChange, className }: ProviderFilterProps) {
  // TODO: Implement provider selection logic
  // TODO: Implement horizontal scroll
  const t = useTranslations("casino");
  return (
    <div className={cn("flex gap-2 overflow-x-auto pt-5 pb-1", className)}>
      <button
        onClick={() => onChange(null)}
        className={cn(
          "shrink-0 cursor-pointer rounded-xl border border-white px-4 py-1.5 text-sm font-medium transition-colors",
          selectedProvider === null ? "bg-[#A7CEBA] text-black" : "bg-[#202427] text-[#878B8E] hover:bg-[#2B2F33]"
        )}
      >
        {t("all")}
      </button>

      {providers.map((provider) => (
        <button
          key={provider}
          onClick={() => onChange(selectedProvider === provider ? null : provider)}
          className={cn(
            "shrink-0 cursor-pointer rounded-xl border-white px-4 py-1.5 text-sm font-medium transition-colors",
            selectedProvider === provider ? "bg-[#A7CEBA] text-black" : "bg-[#202427] text-[#878B8E] hover:bg-[#2B2F33]"
          )}
        >
          {provider}
        </button>
      ))}
    </div>
  );
}
