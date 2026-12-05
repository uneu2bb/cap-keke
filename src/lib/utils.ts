import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Currency = "SYP" | "TRY" | "USD";

export function formatPrice(price: number, currency: Currency = "SYP") {
  const symbols: Record<Currency, string> = {
    SYP: "ل.س",
    TRY: "₺",
    USD: "$",
  };
  const locale = currency === "USD" ? "en-US" : currency === "TRY" ? "tr-TR" : "ar-SY";
  return (
    new Intl.NumberFormat(locale, {
      style: "decimal",
      maximumFractionDigits: currency === "USD" ? 2 : 0,
    }).format(price) +
    " " +
    symbols[currency]
  );
}

export function generateOrderId() {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const d = date.getDate().toString().padStart(2, "0");
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `RC-${y}${m}${d}-${rand}`;
}
