import type { CalculatorInput, CalculatorOutput } from "@/types/calculator";

export function compute(input: CalculatorInput): CalculatorOutput {
  const profitBase = input.revBase - input.costBase;
  const marginBase = input.revBase > 0 ? (profitBase / input.revBase) * 100 : 0;

  const priceTarget = input.priceBase * input.ppp;
  const revTarget = input.revBase * input.ppp;
  const costTarget = input.costBase * input.ppp;
  const profitTarget = revTarget - costTarget; // or profitBase * input.ppp
  const marginTarget = revTarget > 0 ? (profitTarget / revTarget) * 100 : 0;

  return {
    profitBase,
    marginBase,
    priceTarget,
    revTarget,
    costTarget,
    profitTarget,
    marginTarget,
  };
}

