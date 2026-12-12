import type { Language } from "./i18n";

/** A euro price the way each language writes it ("€12", "12 €"); null when entry is free. */
export function formatPrice(price: number, language: Language): string | null {
  if (price <= 0) return null;
  const amount = Number.isInteger(price) ? String(price) : price.toFixed(2);
  return language === "bg" ? `${amount.replace(".", ",")} €` : `€${amount}`;
}
