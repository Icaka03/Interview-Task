"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { debounce } from "@/lib/utils";
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  debounceMs?: number;
  className?: string;
}

// BONUS: Implement SearchInput component
// This component should:
// 1. Show a search input field with icon
// 2. Support debounced search (default 300ms)
// 3. Show clear button when has value

export function SearchInput({ value, onChange, debounceMs = 300, className }: SearchInputProps) {
  const t = useTranslations("casino");
  const [inputValue, setInputValue] = useState(value);

  const debouncedOnChange = useMemo(() => debounce((val: string) => onChange(val), debounceMs), [onChange, debounceMs]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    debouncedOnChange(e.target.value);
  };

  const handleClear = () => {
    setInputValue("");
    onChange("");
  };
  // TODO: Implement debounce logic
  // TIP: import { debounce } from "@/lib/utils" and use it to wrap the onChange callback
  // TODO: Handle input changes with debounce
  // TODO: Implement clear button functionality

  return (
    <div className={cn("relative", className)}>
      {/* TODO: Implement search input with icon */}

      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder={t("search")}
        className="w-full rounded-lg bg-[#2B2F33] py-2 pr-4 pl-10 text-white focus:outline-none"
      />
      <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-[#878B8E]" />
      {inputValue ? (
        <X className="absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 cursor-pointer text-[#878B8E]" onClick={handleClear} />
      ) : (
        ""
      )}
    </div>
  );
}
