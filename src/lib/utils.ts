import { type ClassValue, clsx } from "clsx";
import { type Locale, type LocalizedText } from "@/types/diagnosis";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getLocalizedText(text: LocalizedText, locale: Locale) {
  return text[locale];
}
