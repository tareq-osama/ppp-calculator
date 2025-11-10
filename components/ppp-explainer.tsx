import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";

export function PppExplainer() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Info className="h-5 w-5" />
          What is Purchasing Power Parity (PPP)?
        </CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground space-y-2">
        <p>
          <strong>Purchasing Power Parity (PPP)</strong> compares currencies by what they can buy locally, 
          not by forex rates. It measures how much of a target currency is needed to purchase the same 
          goods and services that one unit of the base currency can buy.
        </p>
        <p>
          Use the PPP rate (target currency per 1 unit of base currency) to estimate locally equivalent 
          prices, revenues, and profits. This helps founders replicate business models across different 
          markets without currency-exchange distortions.
        </p>
        <p>
          <strong>Auto-Calculation:</strong> The PPP rate automatically updates when you change countries 
          or currencies, based on World Bank and OECD data (2023-2024). You can manually edit the rate 
          at any time if you have more accurate regional data.
        </p>
        <p className="text-xs italic">
          Note: PPP rates are estimates and can vary based on the source and time period. 
          Consider them as guidelines rather than exact conversions.
        </p>
      </CardContent>
    </Card>
  );
}

