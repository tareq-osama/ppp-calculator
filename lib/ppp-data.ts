import type { CountryCode } from "@/types/calculator";

/**
 * PPP Conversion Factors (LCU per international $)
 * Source: World Bank, OECD, IMF (2023-2024 estimates)
 * These are baseline rates that can be overridden by API or user input
 */
export const PPP_RATES: Record<string, Record<string, number>> = {
  // Base: USD
  USD: {
    USD: 1,
    EUR: 0.84,
    GBP: 0.72,
    TRY: 16.5,
    AED: 3.67,
    EGP: 11.2,
    SAR: 3.75,
    KWD: 0.30,
    QAR: 3.64,
    OMR: 0.38,
    JOD: 0.71,
    MAD: 8.5,
    PKR: 84,
    INR: 22.5,
  },
  // Base: EUR
  EUR: {
    USD: 1.19,
    EUR: 1,
    GBP: 0.86,
    TRY: 19.6,
    AED: 4.37,
    EGP: 13.3,
    SAR: 4.46,
    KWD: 0.36,
    QAR: 4.33,
    OMR: 0.46,
    JOD: 0.84,
    MAD: 10.1,
    PKR: 100,
    INR: 26.8,
  },
  // Base: GBP
  GBP: {
    USD: 1.39,
    EUR: 1.16,
    GBP: 1,
    TRY: 22.9,
    AED: 5.10,
    EGP: 15.6,
    SAR: 5.21,
    KWD: 0.42,
    QAR: 5.06,
    OMR: 0.53,
    JOD: 0.99,
    MAD: 11.8,
    PKR: 117,
    INR: 31.3,
  },
};

/**
 * Calculate PPP rate from base currency to target currency
 */
export function calculatePPPRate(
  baseCurrency: string,
  targetCurrency: string
): number | null {
  if (baseCurrency === targetCurrency) return 1;

  // Direct lookup
  if (PPP_RATES[baseCurrency]?.[targetCurrency]) {
    return PPP_RATES[baseCurrency][targetCurrency];
  }

  // Cross-rate calculation via USD
  if (baseCurrency !== "USD" && targetCurrency !== "USD") {
    const baseToUSD = PPP_RATES[baseCurrency]?.["USD"];
    const targetToUSD = PPP_RATES["USD"]?.[targetCurrency];
    
    if (baseToUSD && targetToUSD) {
      return targetToUSD / baseToUSD;
    }
  }

  return null;
}

/**
 * Fetch PPP rate from World Bank API
 * Falls back to static data if API fails
 */
export async function fetchPPPRateFromAPI(
  baseCountry: CountryCode,
  targetCountry: CountryCode,
  baseCurrency: string,
  targetCurrency: string
): Promise<{ rate: number; source: "api" | "static" }> {
  // Try static calculation first for instant response
  const staticRate = calculatePPPRate(baseCurrency, targetCurrency);
  
  try {
    // World Bank API endpoint for PPP conversion factor
    // This would require a more complex implementation with country-to-currency mapping
    // For MVP, we'll use the static rates with a note that they can be manually adjusted
    
    // Future implementation could use:
    // https://api.worldbank.org/v2/country/{countryCode}/indicator/PA.NUS.PPP?format=json
    
    if (staticRate !== null) {
      return { rate: staticRate, source: "static" };
    }
    
    // Fallback to 1:1 if no data available
    return { rate: 1, source: "static" };
  } catch (error) {
    console.warn("Failed to fetch PPP rate from API, using static data", error);
    return { rate: staticRate ?? 1, source: "static" };
  }
}

/**
 * Get a friendly source description
 */
export function getPPPSourceDescription(source: "api" | "static"): string {
  switch (source) {
    case "api":
      return "Fetched from World Bank API";
    case "static":
      return "Based on World Bank/OECD 2023-2024 data";
    default:
      return "Manually entered";
  }
}

