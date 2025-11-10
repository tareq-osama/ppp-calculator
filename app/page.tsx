"use client";

import { useState, useCallback } from "react";
import { CalculatorForm } from "@/components/calculator-form";
import { ResultsPanel } from "@/components/results-panel";
import type { CalcSchema } from "@/lib/schema";

export default function Home() {
  const [formData, setFormData] = useState<CalcSchema | null>(null);

  // Memoize the callback to prevent infinite re-renders
  const handleFormChange = useCallback((values: CalcSchema) => {
    setFormData(values);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-3">
          PPP Business Model Calculator
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Convert your business model from one market to another using Purchasing Power Parity.
          Enter your base market data and see instant PPP-adjusted results.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="lg:sticky lg:top-4">
          <CalculatorForm onChange={handleFormChange} />
        </div>
        <div>
          {formData && <ResultsPanel input={formData} />}
        </div>
      </div>
    </div>
  );
}

