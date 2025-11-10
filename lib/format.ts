import type { CurrencyCode } from "@/types/calculator";
import { getCurrencyByCode } from "./constants";

export function formatCurrency(value: number, currencyCode: CurrencyCode): string {
  const currency = getCurrencyByCode(currencyCode);
  
  // Check if value is a whole number
  const isWholeNumber = value % 1 === 0;
  
  try {
    // Use Intl.NumberFormat for proper currency formatting
    const formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: isWholeNumber ? 0 : 2,
      maximumFractionDigits: 2,
    });
    return formatter.format(value);
  } catch {
    // Fallback if currency code is not supported by Intl
    const symbol = currency?.symbol || currencyCode;
    return `${symbol}${value.toLocaleString("en-US", { minimumFractionDigits: isWholeNumber ? 0 : 2, maximumFractionDigits: 2 })}`;
  }
}

export function formatPercentage(value: number): string {
  // Check if value is a whole number
  const isWholeNumber = value % 1 === 0;
  return `${isWholeNumber ? value.toFixed(0) : value.toFixed(2)}%`;
}

export function formatNumber(value: number): string {
  const isWholeNumber = value % 1 === 0;
  return value.toLocaleString("en-US", { minimumFractionDigits: isWholeNumber ? 0 : 2, maximumFractionDigits: 2 });
}

