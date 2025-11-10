# PPP Auto-Calculation Feature

## Overview

The PPP Calculator now automatically generates PPP (Purchasing Power Parity) rates when you select countries and currencies. The field remains **fully editable** so you can override with your own data.

---

## ✨ Features

### 1. **Auto-Generation**
- PPP rate automatically updates when you:
  - Change base country
  - Change target country
  - Change base currency
  - Change target currency

### 2. **Inline Editing**
- Click in the PPP field and type any value
- Your manual value overrides the auto-calculated rate
- System tracks that it's manually entered

### 3. **Refresh Button**
- Click the refresh icon (🔄) to restore the calculated rate
- Useful if you manually edited and want to go back
- Shows loading animation while calculating

### 4. **Smart Indicators**
- **Source tracking**: Shows where the rate came from
  - "Based on World Bank/OECD 2023-2024 data" (auto-calculated)
  - "Manually entered - click refresh to restore calculated value" (user edited)
- **Live preview**: Shows "1 USD = 16 TRY (purchasing power)" format
- **Visual feedback**: Info icon (ℹ️) to indicate important field

---

## 🎯 How It Works

### Data Source

The calculator uses a curated database of PPP conversion factors from:
- **World Bank** PPP data (PA.NUS.PPP indicator)
- **OECD** purchasing power parities
- **IMF** exchange rate data
- Period: **2023-2024** estimates

### Calculation Logic

```typescript
// Example: USD to TRY
Base Currency: USD
Target Currency: TRY
PPP Rate: 16.5

// This means:
1 USD has the same purchasing power as 16.5 TRY locally
```

### Supported Currency Pairs

The system includes rates for:
- **Major currencies**: USD, EUR, GBP
- **Middle East**: AED, SAR, KWD, QAR, OMR, JOD
- **Africa**: EGP, MAD
- **Asia**: INR, PKR, TRY

---

## 🔄 User Experience Flow

### Scenario 1: Default Auto-Calculation
1. Select "United States" as base country → USD currency
2. Select "Turkey" as target country → TRY currency
3. **PPP field auto-fills with 16.5**
4. Helper text shows: "Based on World Bank/OECD 2023-2024 data"
5. Preview shows: "1 USD = 16.5 TRY (purchasing power)"

### Scenario 2: Manual Override
1. User clicks in PPP field
2. Types "18" (perhaps they have more recent data)
3. Helper text changes to: "Manually entered - click refresh to restore calculated value"
4. Calculator uses the manual value

### Scenario 3: Restore Auto-Calculated
1. User has manually entered a value
2. Clicks refresh button (🔄)
3. Field resets to calculated value
4. Toast notification: "PPP rate updated"

---

## 📊 PPP Rate Database

### File: `lib/ppp-data.ts`

```typescript
// Structure
const PPP_RATES = {
  USD: {
    TRY: 16.5,
    EUR: 0.84,
    INR: 22.5,
    // ... more
  },
  EUR: {
    USD: 1.19,
    TRY: 19.6,
    // ... more
  }
};
```

### Adding New Currencies

To add a new currency:

1. Open `lib/ppp-data.ts`
2. Add entries to the `PPP_RATES` object:

```typescript
USD: {
  // ... existing
  BRL: 4.8,  // Brazilian Real
},
BRL: {
  USD: 0.21,
  EUR: 0.18,
  // ... other currencies
}
```

3. Update `lib/constants.ts`:

```typescript
export const CURRENCIES: Currency[] = [
  // ... existing
  { code: "BRL", name: "Brazilian Real", symbol: "R$" },
];
```

---

## 🔧 Technical Implementation

### Component: `calculator-form.tsx`

**State Management:**
```typescript
const [pppSource, setPppSource] = useState<"api" | "static" | "manual">("static");
const [isLoadingPPP, setIsLoadingPPP] = useState(false);
```

**Auto-Calculate Effect:**
```typescript
useEffect(() => {
  // Watch for country/currency changes
  if (baseCurrency !== targetCurrency) {
    const result = await fetchPPPRateFromAPI(...);
    setValue("ppp", result.rate);
    setPppSource(result.source);
  }
}, [baseCountry, targetCountry, baseCurrency, targetCurrency]);
```

**Manual Edit Detection:**
```typescript
onChange={(e) => {
  register("ppp").onChange(e);
  if (e.target.value) {
    setPppSource("manual");  // Track as manual entry
  }
}}
```

---

## 🌐 Future Enhancements

### Phase 1 (Current) ✅
- Static database of common PPP rates
- Auto-calculation on country/currency change
- Inline editing with manual override
- Refresh functionality

### Phase 2 (Future)
- [ ] Real-time API integration with World Bank
- [ ] Automatic rate updates (daily/weekly)
- [ ] Historical rate viewing
- [ ] Rate change notifications

### Phase 3 (Future)
- [ ] Custom rate presets
- [ ] Save favorite country pairs
- [ ] PPP rate explanations per country
- [ ] Sector-specific PPP (e.g., tech vs retail)

---

## 🔍 Data Sources & References

### Official Sources:
1. **World Bank**: https://data.worldbank.org/indicator/PA.NUS.PPP
   - Indicator: PA.NUS.PPP
   - Description: "PPP conversion factor, private consumption (LCU per international $)"

2. **OECD**: https://data.oecd.org/conversion/purchasing-power-parities-ppp.htm
   - Annual PPP and exchange rate data
   - Country comparisons

3. **IMF**: https://www.imf.org/external/datamapper/PPPEX@WEO/
   - Implied PPP conversion rate
   - World Economic Outlook data

### Commercial APIs:
- **PPP API**: https://pppapi.com/ (Premium)
- **Purchasing Power Parity API**: https://purchasing-power-parity.com/ (Freemium)

---

## 💡 Use Cases

### 1. SaaS Pricing
"I'm launching my $30/mo SaaS in Turkey. What should I charge?"
- **Auto-calculated**: ₺480/mo (16 × 30)
- **Consider**: Local competition, purchasing power, value perception

### 2. Market Expansion
"My US business makes $400k/mo revenue. What's the equivalent in India?"
- **Auto-calculated**: ₹9,000,000/mo (22.5 × 400k)
- **Consider**: Cost structures may differ regionally

### 3. Budget Planning
"I need to hire developers in Pakistan. What's the equivalent salary?"
- **Auto-calculated**: PKR amounts based on USD salary
- **Adjustment**: Manual edit for cost of living differences

---

## ⚠️ Important Notes

### Limitations:
1. **Not Exchange Rates**: PPP ≠ Forex rates
   - PPP: Purchasing power equivalence
   - Forex: Currency trading rates
   - They can differ significantly!

2. **Estimates**: PPP rates are statistical averages
   - Vary by region within countries
   - Differ by sector (tech vs agriculture)
   - Change over time

3. **User Responsibility**: 
   - Verify rates for your specific market
   - Consider local regulations
   - Factor in operational differences

### Best Practices:
- ✅ Use as starting point
- ✅ Research local market conditions
- ✅ Validate with regional experts
- ✅ Monitor and adjust over time
- ❌ Don't use blindly for pricing
- ❌ Don't assume exact conversions

---

## 🐛 Troubleshooting

### Issue: PPP rate not updating
**Solution**: Click the refresh button (🔄)

### Issue: Rate seems wrong
**Possible causes**:
- Manually entered previously
- Currency pair not in database
- Using forex rate instead of PPP

**Solution**: 
1. Check helper text below field
2. Click refresh to restore calculated rate
3. Verify currencies are selected correctly

### Issue: Want different rate
**Solution**: 
- Simply type your preferred rate
- System will use your manual value
- Click refresh to restore auto-calculated

---

## 📝 Summary

The auto-calculation feature makes the PPP Calculator:
- ⚡ **Faster**: No manual lookup needed
- 🎯 **Accurate**: Based on official data sources
- 🔧 **Flexible**: Full manual override capability
- 💡 **Transparent**: Shows data source clearly
- 🔄 **Convenient**: One-click refresh

**Result**: A professional tool that guides users while respecting their expertise and local knowledge.

---

## 📞 Support

For questions or issues:
1. Check this documentation
2. Review the PPP explainer in the app footer
3. Consult official data sources (World Bank, OECD, IMF)

---

**Last Updated**: November 2025
**Data Period**: 2023-2024

