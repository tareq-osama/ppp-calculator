# PPP Business Model Converter — Product Definition Requirements (PDR)

> **Scope**: Frontend‑only, real‑time calculator built with **Next.js (App Router)** + **TypeScript** + **Tailwind** + **shadcn/ui**. **No backend**. Users fill a form and instantly see PPP‑adjusted pricing and P&L equivalents.

---

## 1) Product Overview
**Problem**: Founders need a fast way to replicate a business model from Market A to Market B without currency‑exchange distortions.

**Solution**: A micro‑SaaS (calculator) that converts price/revenue/cost/profit from a **Base market** to a **Target market** using **PPP rate**. Users enter values and get live results + simple export.

**Non‑goals (MVP)**: Auth, storage, server APIs, auto‑fetch PPP, multi‑user collaboration.

**Primary KPI (MVP)**: Time‑to‑answer (< 10 seconds), Completion rate of calculator (> 80%).

---

## 2) Core User Stories & Acceptance Criteria
1. **Enter inputs and see instant results**
   - Given I open the app, when I fill the form, I see results update in real time **without page reload**.
   - Validation: all numeric inputs are non‑negative; PPP rate > 0.
2. **Switch countries/currencies**
   - I can select Base/Target countries & currencies from dropdowns.
   - I can type any PPP rate manually.
3. **Compare base vs target**
   - I see a clean table: Price, Revenue, Costs, Profit, Profit Margin — for both Base and Target.
4. **Copy/Export**
   - I can copy results to clipboard as CSV/TSV/JSON.
   - (Optional) print‑optimized page.
5. **Share preset** (optional, still frontend‑only)
   - The URL encodes form state (query params) so sharing a link reproduces the calculation.

---

## 3) Calculation Model (Formulas)
Let:
- **Base** currency values entered by user: `priceBase`, `revBase`, `costBase`.
- **PPP** factor (Base → Target): `ppp` (> 0).
- Derived:
  - `profitBase = revBase - costBase`
  - `marginBase = revBase > 0 ? (profitBase / revBase) * 100 : 0`
  - `priceTarget = priceBase * ppp`
  - `revTarget   = revBase   * ppp`
  - `costTarget  = costBase  * ppp`
  - `profitTarget = revTarget - costTarget` **(equivalently `profitBase * ppp`)**
  - `marginTarget = revTarget > 0 ? (profitTarget / revTarget) * 100 : 0`

> Note: This assumes linear PPP scaling across pricing and costs; users can tweak inputs to model different cost structures.

---

## 4) UX & UI
### 4.1 Pages
- **/** (single page): Calculator + Results.

### 4.2 Layout
- Header: logo/title + theme toggle.
- Main grid (responsive):
  - **Left**: Input form (sticky on desktop).
  - **Right**: Results card(s) with Base vs Target comparison table and quick metrics.
- Footer: PPP explanation + credits.

### 4.3 Components (shadcn/ui)
- `Card`, `Input`, `Select`, `Label`, `Button`, `Separator`, `Table`, `Tabs` (optional), `Toast`, `Tooltip`, `Toggle` (theme), `Textarea` (for JSON export preview).

### 4.4 Forms & Validation
- **react-hook-form** + **zod** resolver.
- Client‑side only; show inline errors; numeric inputs accept `,` or `.` (normalize to `.`).

### 4.5 Accessibility
- Labels tied to inputs, proper input types, aria‑live for result updates, sufficient contrast.

### 4.6 Copy (English)
- Field labels concise; helper text for PPP ("Purchasing Power Parity: units of target currency per 1 base currency to equalize purchasing power").

---

## 5) Data Model (Frontend Types)
```ts
// types/calculator.ts
export type CurrencyCode = "USD"|"EUR"|"GBP"|"TRY"|"AED"|"EGP"|"SAR"|"KWD"|"QAR"|"OMR"|"JOD"|"MAD"|"PKR"|"INR";
export type CountryCode = "US"|"TR"|"AE"|"EG"|"SA"|"DE"|"FR"|"GB"|"IN"|"PK"|"MA"|"QA"|"KW"|"OM"|"JO"|"ES"|"IT"; // extend as needed

export interface CalculatorInput {
  baseCountry: CountryCode;
  baseCurrency: CurrencyCode;
  targetCountry: CountryCode;
  targetCurrency: CurrencyCode;
  priceBase: number;     // per unit
  revBase: number;       // per period (e.g., monthly)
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
```

---

## 6) Tech Stack & Packages
- **Next.js 15 (App Router)**, **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **react-hook-form**, **zod**, **zod‑resolver**
- **class‑variance‑authority**, **lucide‑react**
- **sonner** or shadcn `Toast` for notifications
- (Optional) **next‑themes** for dark mode
- (Optional) **Plausible** for analytics (no cookies)

---

## 7) Project Structure
```
app/
  layout.tsx
  page.tsx         // Calculator page
  globals.css
components/
  calculator-form.tsx
  results-panel.tsx
  copy-actions.tsx // copy CSV/JSON buttons
  ppp-explainer.tsx
lib/
  calc.ts          // pure functions (formulas)
  format.ts        // currency/number formatting helpers
  schema.ts        // zod schema
  url-state.ts     // encode/decode state to querystring (optional)
  constants.ts     // currency and country lists
types/
  calculator.ts
```

---

## 8) Schemas, Validation & Defaults
```ts
// lib/schema.ts
import { z } from "zod";
export const calcSchema = z.object({
  baseCountry: z.string().min(1),
  baseCurrency: z.string().min(1),
  targetCountry: z.string().min(1),
  targetCurrency: z.string().min(1),
  priceBase: z.coerce.number().min(0),
  revBase: z.coerce.number().min(0),
  costBase: z.coerce.number().min(0),
  ppp: z.coerce.number().gt(0),
});
export type CalcSchema = z.infer<typeof calcSchema>;
```

---

## 9) Core Logic (Pure Functions)
```ts
// lib/calc.ts
import type { CalculatorInput, CalculatorOutput } from "@/types/calculator";

export function compute(o: CalculatorInput): CalculatorOutput {
  const profitBase = o.revBase - o.costBase;
  const marginBase = o.revBase > 0 ? (profitBase / o.revBase) * 100 : 0;

  const priceTarget  = o.priceBase * o.ppp;
  const revTarget    = o.revBase   * o.ppp;
  const costTarget   = o.costBase  * o.ppp;
  const profitTarget = revTarget - costTarget; // or profitBase * o.ppp
  const marginTarget = revTarget > 0 ? (profitTarget / revTarget) * 100 : 0;

  return { profitBase, marginBase, priceTarget, revTarget, costTarget, profitTarget, marginTarget };
}
```

---

## 10) UI Implementation Sketch (shadcn/ui)
```tsx
// components/calculator-form.tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { calcSchema, type CalcSchema } from "@/lib/schema";
import { Button, Input, Label, Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/*"; // map to actual shadcn imports

export function CalculatorForm({ onChange }: { onChange: (v: CalcSchema) => void }) {
  const { register, watch, setValue, formState: { errors } } = useForm<CalcSchema>({
    resolver: zodResolver(calcSchema),
    mode: "onChange",
    defaultValues: {
      baseCountry: "US",
      baseCurrency: "USD",
      targetCountry: "TR",
      targetCurrency: "TRY",
      priceBase: 30,
      revBase: 400000,
      costBase: 200000,
      ppp: 16,
    }
  });

  // push live changes up
  const values = watch();
  React.useEffect(() => { onChange(values); }, [values, onChange]);

  return (
    <form className="space-y-4">
      {/* Country/Currency selectors & inputs ... */}
      {/* Example: */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Base Country</Label>
          {/* Replace with shadcn Select */}
          <Input {...register("baseCountry")} />
        </div>
        <div>
          <Label>Base Currency</Label>
          <Input {...register("baseCurrency")} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Target Country</Label>
          <Input {...register("targetCountry")} />
        </div>
        <div>
          <Label>Target Currency</Label>
          <Input {...register("targetCurrency")} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label>Price (Base)</Label>
          <Input type="number" step="any" {...register("priceBase")} />
        </div>
        <div>
          <Label>Monthly Revenue (Base)</Label>
          <Input type="number" step="any" {...register("revBase")} />
        </div>
        <div>
          <Label>Monthly Costs (Base)</Label>
          <Input type="number" step="any" {...register("costBase")} />
        </div>
      </div>

      <div>
        <Label>PPP (Base → Target)</Label>
        <Input type="number" step="any" {...register("ppp")} />
      </div>
    </form>
  );
}
```

```tsx
// components/results-panel.tsx
"use client";
import { Card } from "@/components/ui/card";
import { compute } from "@/lib/calc";
import type { CalcSchema } from "@/lib/schema";
import { formatCurrency } from "@/lib/format";

export function ResultsPanel({ input }: { input: CalcSchema }) {
  const r = compute(input);
  return (
    <Card className="p-4 space-y-3">
      <h3 className="text-lg font-semibold">Results</h3>
      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr>
              <th></th>
              <th>Base ({input.baseCurrency})</th>
              <th>Target ({input.targetCurrency})</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Price</td>
              <td>{formatCurrency(input.priceBase, input.baseCurrency)}</td>
              <td>{formatCurrency(r.priceTarget, input.targetCurrency)}</td>
            </tr>
            <tr>
              <td>Revenue</td>
              <td>{formatCurrency(input.revBase, input.baseCurrency)}</td>
              <td>{formatCurrency(r.revTarget, input.targetCurrency)}</td>
            </tr>
            <tr>
              <td>Costs</td>
              <td>{formatCurrency(input.costBase, input.baseCurrency)}</td>
              <td>{formatCurrency(r.costTarget, input.targetCurrency)}</td>
            </tr>
            <tr>
              <td>Profit</td>
              <td>{formatCurrency(r.profitBase, input.baseCurrency)}</td>
              <td>{formatCurrency(r.profitTarget, input.targetCurrency)}</td>
            </tr>
            <tr>
              <td>Margin</td>
              <td>{r.marginBase.toFixed(2)}%</td>
              <td>{r.marginTarget.toFixed(2)}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
}
```

---

## 11) Page Wiring (App Router)
```tsx
// app/page.tsx
import { CalculatorForm } from "@/components/calculator-form";
import { ResultsPanel } from "@/components/results-panel";

export default function Page() {
  const [state, setState] = React.useState<any>(null);
  return (
    <main className="container mx-auto p-4 grid lg:grid-cols-2 gap-6">
      <div>
        <CalculatorForm onChange={setState} />
      </div>
      <div>
        {state ? <ResultsPanel input={state} /> : null}
      </div>
    </main>
  );
}
```

---

## 12) Styling & Theming
- Tailwind preflight, container widths.
- Dark mode via `next-themes` (optional).

---

## 13) Internationalization (Optional v1)
- English UI with currency symbol formatting via `Intl.NumberFormat`.
- Future: arabic/rtl switch.

---

## 14) Export & Share
- **Copy CSV/JSON** buttons create a downloadable blob or copy to clipboard.
- **URL state** encoding using `URLSearchParams` (optional) to make sharable links.

---

## 15) Performance & Quality
- All logic is pure and synchronous; no network requests.
- Lighthouse target: Perf > 95, A11y > 90.
- Unit tests for `lib/calc.ts` with vitest.

---

## 16) Deliverables (MVP Checklist)
- [ ] App Router project bootstrapped
- [ ] shadcn/ui installed & basic theme
- [ ] Calculator form with validation
- [ ] Results panel with base vs target comparison
- [ ] Copy CSV/JSON actions
- [ ] PPP explainer block
- [ ] Print stylesheet (optional)

---

## 17) Suggested Dependencies & Commands
```bash
# Create app
npx create-next-app@latest ppp-saas --ts --eslint --app --tailwind
cd ppp-saas

# Install packages
pnpm add class-variance-authority lucide-react next-themes react-hook-form zod @hookform/resolvers

# shadcn/ui
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button input label select card table separator toast
```

---

## 18) Risks & Mitigations
- **PPP accuracy**: user‑entered; add helper link to official sources; disclaimers.
- **User confusion**: show tooltips and example defaults; keep fields minimal.

---

## 19) Roadmap (Post‑MVP)
- Auto‑fetch PPP from IMF/World Bank (client‑side, cached JSON)
- Multi‑line cost model (split fixed/variable)
- Save presets to LocalStorage
- Simple charts (no external libs) using `<svg>`
- PWA offline support

---

## 20) PPP Explainer (UI Copy)
> **Purchasing Power Parity (PPP)** compares currencies by what they can buy locally, not by forex rates. Use the PPP rate (target currency per 1 unit of base currency) to estimate locally equivalent prices, revenues, and profits.

