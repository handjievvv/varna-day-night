import type { Language } from "./i18n";

/** A euro price the way each language writes it ("€12", "12 €"); null when entry is free. */
export function formatPrice(price: number, language: Language): string | null {
  if (price <= 0) return null;
  const amount = Number.isInteger(price) ? String(price) : price.toFixed(2);
  return language === "bg" ? `${amount.replace(".", ",")} €` : `€${amount}`;
}

/** What a meal or a round of drinks costs one person on average: "~€22", "~22 €". */
export function formatAverage(price: number, language: Language): string {
  return `~${formatPrice(price, language) ?? "0"}`;
}
