"use client";

import { cn } from "@/lib/utils";

interface ProviderFilterProps {
  className?: string;
}

export function ProviderFilterSkeleton({ className }: ProviderFilterProps) {
  return (
    <div className={cn("flex gap-2 overflow-x-auto pt-5 pb-1", className)}>
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className={cn("shrink-0 cursor-pointer rounded-xl bg-[#202427] px-16 py-4 transition-colors hover:bg-[#2B2F33]")}
        ></div>
      ))}
    </div>
  );
}
