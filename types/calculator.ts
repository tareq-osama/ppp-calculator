export type CurrencyCode = "USD" | "EUR" | "GBP" | "TRY" | "AED" | "EGP" | "SAR" | "KWD" | "QAR" | "OMR" | "JOD" | "MAD" | "PKR" | "INR";
export type CountryCode = "US" | "TR" | "AE" | "EG" | "SA" | "DE" | "FR" | "GB" | "IN" | "PK" | "MA" | "QA" | "KW" | "OM" | "JO" | "ES" | "IT";

export interface CalculatorInput {
  baseCountry: CountryCode;
  baseCurrency: CurrencyCode;
  targetCountry: CountryCode;
  targetCurrency: CurrencyCode;
  priceBase: number;     // per unit
  revBase: number;       // monthly revenue
  revBaseAnnual: number; // annual revenue
  costBase: number;      // per period
  ppp: number;           // Base → Target
}

export interface CalculatorOutput {
  profitBase: number;
  marginBase: number;      // %
  priceTarget: number;
  revTarget: number;
  costTarget: number;
  profitTarget: number;
  marginTarget: number;    // %
}

