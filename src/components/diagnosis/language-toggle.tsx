"use client";

import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <ToggleGroup.Root
      type="single"
      value={locale}
      onValueChange={(value) => {
        if (value === "ja" || value === "en") {
          setLocale(value);
        }
      }}
      className="inline-flex rounded-full border border-white/10 bg-white/5 p-1"
      aria-label="language switcher"
    >
      {[
        { value: "ja", label: "JP" },
        { value: "en", label: "EN" },
      ].map((item) => (
        <ToggleGroup.Item
          key={item.value}
          value={item.value}
          className={cn(
            "min-w-12 rounded-full px-3 py-1.5 text-xs font-semibold tracking-[0.2em] text-foreground/65 transition",
            "data-[state=on]:bg-accent-gold data-[state=on]:text-black",
          )}
        >
          {item.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
