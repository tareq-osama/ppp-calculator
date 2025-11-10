import type { CountryCode, CurrencyCode } from "@/types/calculator";

export interface Country {
  code: CountryCode;
  name: string;
  currency: CurrencyCode;
}

export interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
}

export const COUNTRIES: Country[] = [
  { code: "US", name: "United States", currency: "USD" },
  { code: "GB", name: "United Kingdom", currency: "GBP" },
  { code: "DE", name: "Germany", currency: "EUR" },
  { code: "FR", name: "France", currency: "EUR" },
  { code: "ES", name: "Spain", currency: "EUR" },
  { code: "IT", name: "Italy", currency: "EUR" },
  { code: "TR", name: "Turkey", currency: "TRY" },
  { code: "AE", name: "United Arab Emirates", currency: "AED" },
  { code: "EG", name: "Egypt", currency: "EGP" },
  { code: "SA", name: "Saudi Arabia", currency: "SAR" },
  { code: "KW", name: "Kuwait", currency: "KWD" },
  { code: "QA", name: "Qatar", currency: "QAR" },
  { code: "OM", name: "Oman", currency: "OMR" },
  { code: "JO", name: "Jordan", currency: "JOD" },
  { code: "MA", name: "Morocco", currency: "MAD" },
  { code: "PK", name: "Pakistan", currency: "PKR" },
  { code: "IN", name: "India", currency: "INR" },
];

export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "TRY", name: "Turkish Lira", symbol: "₺" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ" },
  { code: "EGP", name: "Egyptian Pound", symbol: "E£" },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼" },
  { code: "KWD", name: "Kuwaiti Dinar", symbol: "د.ك" },
  { code: "QAR", name: "Qatari Riyal", symbol: "﷼" },
  { code: "OMR", name: "Omani Rial", symbol: "﷼" },
  { code: "JOD", name: "Jordanian Dinar", symbol: "د.ا" },
  { code: "MAD", name: "Moroccan Dirham", symbol: "د.م." },
  { code: "PKR", name: "Pakistani Rupee", symbol: "₨" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
];

export function getCurrencyByCode(code: CurrencyCode): Currency | undefined {
  return CURRENCIES.find(c => c.code === code);
}

export function getCountryByCode(code: CountryCode): Country | undefined {
  return COUNTRIES.find(c => c.code === code);
}

