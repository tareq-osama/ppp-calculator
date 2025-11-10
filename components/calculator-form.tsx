"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { calcSchema, type CalcSchema } from "@/lib/schema";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { COUNTRIES, CURRENCIES } from "@/lib/constants";
import { fetchPPPRateFromAPI, getPPPSourceDescription } from "@/lib/ppp-data";
import { RefreshCw, Info } from "lucide-react";
import { toast } from "sonner";

interface CalculatorFormProps {
  onChange: (values: CalcSchema) => void;
}

export function CalculatorForm({ onChange }: CalculatorFormProps) {
  const [pppSource, setPppSource] = useState<"api" | "static" | "manual">("static");
  const [isLoadingPPP, setIsLoadingPPP] = useState(false);

  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CalcSchema>({
    resolver: zodResolver(calcSchema),
    mode: "onChange",
    defaultValues: {
      baseCountry: "US",
      baseCurrency: "USD",
      targetCountry: "TR",
      targetCurrency: "TRY",
      priceBase: 30,
      revBase: 400000,
      revBaseAnnual: 4800000,
      costBase: 200000,
      ppp: 16,
    },
  });

  // Use watch subscription to avoid infinite loops
  useEffect(() => {
    const subscription = watch((value) => {
      const result = calcSchema.safeParse(value);
      if (result.success) {
        onChange(result.data);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  const values = watch();

  // Sync monthly and annual revenue
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "revBase" && value.revBase !== undefined) {
        const annual = value.revBase * 12;
        if (Math.abs(annual - (value.revBaseAnnual || 0)) > 0.01) {
          setValue("revBaseAnnual", annual, { shouldValidate: false });
        }
      } else if (name === "revBaseAnnual" && value.revBaseAnnual !== undefined) {
        const monthly = value.revBaseAnnual / 12;
        if (Math.abs(monthly - (value.revBase || 0)) > 0.01) {
          setValue("revBase", monthly, { shouldValidate: false });
        }
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setValue]);

  // Auto-set currencies when countries change
  useEffect(() => {
    if (values.baseCountry) {
      const country = COUNTRIES.find(c => c.code === values.baseCountry);
      if (country && country.currency !== values.baseCurrency) {
        setValue("baseCurrency", country.currency);
      }
    }
  }, [values.baseCountry, setValue, values.baseCurrency]);

  useEffect(() => {
    if (values.targetCountry) {
      const country = COUNTRIES.find(c => c.code === values.targetCountry);
      if (country && country.currency !== values.targetCurrency) {
        setValue("targetCurrency", country.currency);
      }
    }
  }, [values.targetCountry, setValue, values.targetCurrency]);

  // Auto-calculate PPP when countries or currencies change
  useEffect(() => {
    const loadPPPRate = async () => {
      if (!values.baseCountry || !values.targetCountry || !values.baseCurrency || !values.targetCurrency) {
        return;
      }

      // Skip if currencies are the same
      if (values.baseCurrency === values.targetCurrency) {
        setValue("ppp", 1);
        setPppSource("static");
        return;
      }

      setIsLoadingPPP(true);
      try {
        const result = await fetchPPPRateFromAPI(
          values.baseCountry,
          values.targetCountry,
          values.baseCurrency,
          values.targetCurrency
        );
        
        setValue("ppp", result.rate);
        setPppSource(result.source);
      } catch (error) {
        console.error("Failed to load PPP rate:", error);
        toast.error("Failed to load PPP rate");
      } finally {
        setIsLoadingPPP(false);
      }
    };

    loadPPPRate();
  }, [values.baseCountry, values.targetCountry, values.baseCurrency, values.targetCurrency, setValue]);

  const handleRefreshPPP = async () => {
    setIsLoadingPPP(true);
    try {
      const result = await fetchPPPRateFromAPI(
        values.baseCountry,
        values.targetCountry,
        values.baseCurrency,
        values.targetCurrency
      );
      
      setValue("ppp", result.rate);
      setPppSource(result.source);
      toast.success("PPP rate updated");
    } catch (error) {
      toast.error("Failed to refresh PPP rate");
    } finally {
      setIsLoadingPPP(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Input Data</CardTitle>
        <CardDescription>
          Enter your base market data and PPP rate
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="baseCountry">Base Country</Label>
              <Select
                value={values.baseCountry}
                onValueChange={(value) => setValue("baseCountry", value)}
              >
                <SelectTrigger id="baseCountry">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {COUNTRIES.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.baseCountry && (
                <p className="text-sm text-destructive">{errors.baseCountry.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="baseCurrency">Base Currency</Label>
              <div className="flex h-10 w-full items-center rounded-md border border-input bg-muted px-3 py-2 text-sm">
                {values.baseCurrency ? (
                  <span className="font-medium">
                    {values.baseCurrency} - {CURRENCIES.find(c => c.code === values.baseCurrency)?.name}
                  </span>
                ) : (
                  <span className="text-muted-foreground">Select country first</span>
                )}
              </div>
              {errors.baseCurrency && (
                <p className="text-sm text-destructive">{errors.baseCurrency.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="targetCountry">Target Country</Label>
              <Select
                value={values.targetCountry}
                onValueChange={(value) => setValue("targetCountry", value)}
              >
                <SelectTrigger id="targetCountry">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {COUNTRIES.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.targetCountry && (
                <p className="text-sm text-destructive">{errors.targetCountry.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetCurrency">Target Currency</Label>
              <div className="flex h-10 w-full items-center rounded-md border border-input bg-muted px-3 py-2 text-sm">
                {values.targetCurrency ? (
                  <span className="font-medium">
                    {values.targetCurrency} - {CURRENCIES.find(c => c.code === values.targetCurrency)?.name}
                  </span>
                ) : (
                  <span className="text-muted-foreground">Select country first</span>
                )}
              </div>
              {errors.targetCurrency && (
                <p className="text-sm text-destructive">{errors.targetCurrency.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ppp" className="flex items-center gap-2">
              PPP Rate (Base → Target)
              <Info className="h-4 w-4 text-muted-foreground" />
            </Label>
            <div className="flex gap-2">
              <Input
                id="ppp"
                type="number"
                step="any"
                {...register("ppp")}
                placeholder="16"
                onChange={(e) => {
                  register("ppp").onChange(e);
                  if (e.target.value) {
                    setPppSource("manual");
                  }
                }}
                className={isLoadingPPP ? "opacity-50" : ""}
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleRefreshPPP}
                disabled={isLoadingPPP}
                title="Refresh PPP rate"
              >
                <RefreshCw className={`h-4 w-4 ${isLoadingPPP ? "animate-spin" : ""}`} />
              </Button>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs text-muted-foreground">
                {values.baseCurrency && values.targetCurrency
                  ? `1 ${values.baseCurrency} = ${values.ppp} ${values.targetCurrency} (purchasing power)`
                  : "Units of target currency per 1 base currency to equalize purchasing power"}
              </p>
              <p className="text-xs text-muted-foreground italic">
                {pppSource === "manual" 
                  ? "Manually entered - click refresh to restore calculated value"
                  : getPPPSourceDescription(pppSource)}
              </p>
            </div>
            {errors.ppp && (
              <p className="text-sm text-destructive">{errors.ppp.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="priceBase">Price per Unit (Base)</Label>
            <Input
              id="priceBase"
              type="number"
              step="any"
              {...register("priceBase")}
              placeholder="30"
            />
            {errors.priceBase && (
              <p className="text-sm text-destructive">{errors.priceBase.message}</p>
            )}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="revBase">Monthly Revenue (Base)</Label>
                <Input
                  id="revBase"
                  type="number"
                  step="any"
                  {...register("revBase")}
                  placeholder="400000"
                />
                {errors.revBase && (
                  <p className="text-sm text-destructive">{errors.revBase.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="revBaseAnnual">Annual Revenue (Base)</Label>
                <Input
                  id="revBaseAnnual"
                  type="number"
                  step="any"
                  {...register("revBaseAnnual")}
                  placeholder="4800000"
                />
                <p className="text-xs text-muted-foreground">
                  Monthly × 12 (auto-synced)
                </p>
                {errors.revBaseAnnual && (
                  <p className="text-sm text-destructive">{errors.revBaseAnnual.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="costBase">Monthly Costs (Base)</Label>
              <Input
                id="costBase"
                type="number"
                step="any"
                {...register("costBase")}
                placeholder="200000"
              />
              {errors.costBase && (
                <p className="text-sm text-destructive">{errors.costBase.message}</p>
              )}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

