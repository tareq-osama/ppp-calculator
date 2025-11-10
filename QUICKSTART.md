# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
pnpm install
# or
npm install
# or
yarn install
```

### 2. Start Development Server
```bash
pnpm dev
```

### 3. Open Your Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## First Use

When you open the app, you'll see:

1. **Left Panel**: Input form with:
   - Base Country & Currency selectors
   - Target Country & Currency selectors
   - PPP Rate input (with helpful tooltip)
   - Price per Unit input
   - Monthly Revenue input
   - Monthly Costs input

2. **Right Panel**: Results showing:
   - Comparison table (Base vs Target)
   - Price, Revenue, Costs, Profit, Margin
   - PPP rate summary
   - Export buttons (CSV, JSON, Share URL)

3. **Footer**: PPP explainer card

---

## Example Calculation

Let's convert a US-based SaaS to Turkey:

### Input:
- **Base**: United States (USD)
- **Target**: Turkey (TRY)
- **PPP Rate**: 16 (1 USD = 16 TRY in purchasing power)
- **Price**: $30/month
- **Monthly Revenue**: $400,000
- **Monthly Costs**: $200,000

### Results:
- **Target Price**: ₺480/month
- **Target Revenue**: ₺6,400,000
- **Target Costs**: ₺3,200,000
- **Target Profit**: ₺3,200,000
- **Profit Margin**: 50% (same as base)

---

## Key Features to Try

### 1. Real-time Updates
As you type in any input field, results update instantly—no save or calculate button needed!

### 2. Dark Mode
Click the sun/moon icon in the header to toggle dark mode.

### 3. Export Data
- **Copy CSV**: Get comma-separated values for spreadsheets
- **Copy JSON**: Get structured data for APIs or databases
- **Share URL**: Generate a link with all your inputs pre-filled

### 4. Shareable Links
The "Share URL" button creates a URL with all your data encoded. Anyone with the link will see the same calculation.

---

## Understanding the Calculations

### Profit Calculation
```
Profit (Base) = Revenue (Base) - Costs (Base)
Profit (Target) = Revenue (Target) - Costs (Target)
```

### Margin Calculation
```
Margin = (Profit / Revenue) × 100
```

### PPP Conversion
```
Target Value = Base Value × PPP Rate
```

**Note**: The margin percentage stays the same between base and target because we apply the same PPP rate to both revenue and costs.

---

## Where to Find PPP Rates

PPP rates vary by source and time period. Here are reliable sources:

1. **OECD Data**: https://data.oecd.org/conversion/purchasing-power-parities-ppp.htm
2. **World Bank**: https://data.worldbank.org/indicator/PA.NUS.PPP
3. **IMF**: https://www.imf.org/external/datamapper/PPPEX@WEO/
4. **Numbeo**: https://www.numbeo.com/ (crowd-sourced cost of living data)

**Tip**: Always add a disclaimer that PPP is an estimate and actual market conditions may vary!

---

## Customization Tips

### Adding More Countries
Edit `lib/constants.ts` to add new countries or currencies:

```typescript
export const COUNTRIES: Country[] = [
  // Add your country here
  { code: "BR", name: "Brazil", currency: "BRL" },
  // ...existing countries
];

export const CURRENCIES: Currency[] = [
  // Add your currency here
  { code: "BRL", name: "Brazilian Real", symbol: "R$" },
  // ...existing currencies
];
```

### Changing Default Values
Edit `components/calculator-form.tsx` in the `defaultValues` section:

```typescript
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
```

### Styling
All colors are defined in `app/globals.css` using CSS variables. Change the theme colors there to match your brand.

---

## Troubleshooting

### Port Already in Use
If port 3000 is taken:
```bash
pnpm dev -- -p 3001
```

### Dependencies Won't Install
Try clearing cache:
```bash
pnpm store prune
pnpm install
```

### TypeScript Errors
Make sure you're using Node.js 18 or later:
```bash
node --version
```

---

## Production Deployment

### Build for Production
```bash
pnpm build
```

### Test Production Build Locally
```bash
pnpm start
```

### Deploy to Vercel
```bash
npx vercel
```

Or connect your Git repository to Vercel for automatic deployments.

### Other Platforms
This app works on any platform that supports Next.js:
- Netlify
- Cloudflare Pages
- AWS Amplify
- Azure Static Web Apps
- Self-hosted (Docker, VPS)

---

## Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Happy calculating! 🎉

