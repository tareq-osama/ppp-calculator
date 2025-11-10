"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, FileJson, FileText, Share2, Check } from "lucide-react";
import { toast } from "sonner";
import type { CalcSchema } from "@/lib/schema";
import type { CalculatorOutput } from "@/types/calculator";
import { encodeStateToUrl } from "@/lib/url-state";

interface CopyActionsProps {
  input: CalcSchema;
  result: CalculatorOutput;
}

export function CopyActions({ input, result }: CopyActionsProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      toast.success(`Copied ${type} to clipboard!`);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      toast.error("Failed to copy to clipboard");
    }
  };

  const generateCSV = () => {
    const revTargetAnnual = input.revBaseAnnual * input.ppp;
    const headers = ["Metric", `Base (${input.baseCurrency})`, `Target (${input.targetCurrency})`];
    const rows = [
      ["Price per Unit", input.priceBase, result.priceTarget],
      ["Monthly Revenue", input.revBase, result.revTarget],
      ["Annual Revenue", input.revBaseAnnual, revTargetAnnual],
      ["Monthly Costs", input.costBase, result.costTarget],
      ["Monthly Profit", result.profitBase, result.profitTarget],
      ["Profit Margin (%)", result.marginBase, result.marginTarget],
      ["", "", ""],
      ["PPP Rate", input.ppp, ""],
      ["Base Country", input.baseCountry, ""],
      ["Target Country", input.targetCountry, ""],
    ];

    const csv = [
      headers.join(","),
      ...rows.map(row => row.join(",")),
    ].join("\n");

    return csv;
  };

  const generateJSON = () => {
    const revTargetAnnual = input.revBaseAnnual * input.ppp;
    const data = {
      input: {
        baseCountry: input.baseCountry,
        baseCurrency: input.baseCurrency,
        targetCountry: input.targetCountry,
        targetCurrency: input.targetCurrency,
        priceBase: input.priceBase,
        revBase: input.revBase,
        revBaseAnnual: input.revBaseAnnual,
        costBase: input.costBase,
        ppp: input.ppp,
      },
      results: {
        base: {
          price: input.priceBase,
          revenueMonthly: input.revBase,
          revenueAnnual: input.revBaseAnnual,
          costs: input.costBase,
          profit: result.profitBase,
          margin: result.marginBase,
        },
        target: {
          price: result.priceTarget,
          revenueMonthly: result.revTarget,
          revenueAnnual: revTargetAnnual,
          costs: result.costTarget,
          profit: result.profitTarget,
          margin: result.marginTarget,
        },
      },
    };

    return JSON.stringify(data, null, 2);
  };

  const handleShareURL = () => {
    const url = `${window.location.origin}${encodeStateToUrl(input)}`;
    handleCopy(url, "shareable URL");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Export & Share</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCopy(generateCSV(), "CSV")}
          >
            {copied === "CSV" ? (
              <Check className="h-4 w-4 mr-2" />
            ) : (
              <FileText className="h-4 w-4 mr-2" />
            )}
            Copy CSV
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCopy(generateJSON(), "JSON")}
          >
            {copied === "JSON" ? (
              <Check className="h-4 w-4 mr-2" />
            ) : (
              <FileJson className="h-4 w-4 mr-2" />
            )}
            Copy JSON
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleShareURL}
          >
            {copied === "shareable URL" ? (
              <Check className="h-4 w-4 mr-2" />
            ) : (
              <Share2 className="h-4 w-4 mr-2" />
            )}
            Share URL
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

