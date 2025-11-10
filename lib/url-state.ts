import type { CalcSchema } from "./schema";

export function encodeStateToUrl(state: CalcSchema): string {
  const params = new URLSearchParams();
  
  Object.entries(state).forEach(([key, value]) => {
    params.set(key, String(value));
  });
  
  return `?${params.toString()}`;
}

export function decodeStateFromUrl(searchParams: URLSearchParams): Partial<CalcSchema> | null {
  try {
    const state: Partial<CalcSchema> = {};
    
    const baseCountry = searchParams.get("baseCountry");
    const baseCurrency = searchParams.get("baseCurrency");
    const targetCountry = searchParams.get("targetCountry");
    const targetCurrency = searchParams.get("targetCurrency");
    const priceBase = searchParams.get("priceBase");
    const revBase = searchParams.get("revBase");
    const costBase = searchParams.get("costBase");
    const ppp = searchParams.get("ppp");
    
    if (baseCountry) state.baseCountry = baseCountry;
    if (baseCurrency) state.baseCurrency = baseCurrency;
    if (targetCountry) state.targetCountry = targetCountry;
    if (targetCurrency) state.targetCurrency = targetCurrency;
    if (priceBase) state.priceBase = parseFloat(priceBase);
    if (revBase) state.revBase = parseFloat(revBase);
    if (costBase) state.costBase = parseFloat(costBase);
    if (ppp) state.ppp = parseFloat(ppp);
    
    return Object.keys(state).length > 0 ? state : null;
  } catch {
    return null;
  }
}

