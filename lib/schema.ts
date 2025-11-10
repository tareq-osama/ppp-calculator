import { z } from "zod";

export const calcSchema = z.object({
  baseCountry: z.string().min(1, "Base country is required"),
  baseCurrency: z.string().min(1, "Base currency is required"),
  targetCountry: z.string().min(1, "Target country is required"),
  targetCurrency: z.string().min(1, "Target currency is required"),
  priceBase: z.coerce.number().min(0, "Price must be non-negative"),
  revBase: z.coerce.number().min(0, "Monthly revenue must be non-negative"),
  revBaseAnnual: z.coerce.number().min(0, "Annual revenue must be non-negative"),
  costBase: z.coerce.number().min(0, "Costs must be non-negative"),
  ppp: z.coerce.number().gt(0, "PPP rate must be greater than 0"),
});

export type CalcSchema = z.infer<typeof calcSchema>;

