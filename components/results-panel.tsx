"use client";

import { compute } from "@/lib/calc";
import { formatCurrency, formatPercentage } from "@/lib/format";
import type { CalcSchema } from "@/lib/schema";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { CopyActions } from "./copy-actions";

interface ResultsPanelProps {
  input: CalcSchema;
}

export function ResultsPanel({ input }: ResultsPanelProps) {
  const result = compute(input);
  const revTargetAnnual = input.revBaseAnnual * input.ppp;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>PPP-Adjusted Results</CardTitle>
          <CardDescription>
            Comparison of Base vs Target market metrics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Metric</TableHead>
                  <TableHead>Base ({input.baseCurrency})</TableHead>
                  <TableHead>Target ({input.targetCurrency})</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Price per Unit</TableCell>
                  <TableCell>{formatCurrency(input.priceBase, input.baseCurrency)}</TableCell>
                  <TableCell>{formatCurrency(result.priceTarget, input.targetCurrency)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Monthly Revenue</TableCell>
                  <TableCell>{formatCurrency(input.revBase, input.baseCurrency)}</TableCell>
                  <TableCell>{formatCurrency(result.revTarget, input.targetCurrency)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Annual Revenue</TableCell>
                  <TableCell>{formatCurrency(input.revBaseAnnual, input.baseCurrency)}</TableCell>
                  <TableCell>{formatCurrency(revTargetAnnual, input.targetCurrency)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Monthly Costs</TableCell>
                  <TableCell>{formatCurrency(input.costBase, input.baseCurrency)}</TableCell>
                  <TableCell>{formatCurrency(result.costTarget, input.targetCurrency)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Monthly Profit</TableCell>
                  <TableCell className={result.profitBase < 0 ? "text-destructive" : "text-green-600"}>
                    {formatCurrency(result.profitBase, input.baseCurrency)}
                  </TableCell>
                  <TableCell className={result.profitTarget < 0 ? "text-destructive" : "text-green-600"}>
                    {formatCurrency(result.profitTarget, input.targetCurrency)}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Profit Margin</TableCell>
                  <TableCell className={result.marginBase < 0 ? "text-destructive" : "text-green-600"}>
                    {formatPercentage(result.marginBase)}
                  </TableCell>
                  <TableCell className={result.marginTarget < 0 ? "text-destructive" : "text-green-600"}>
                    {formatPercentage(result.marginTarget)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">PPP Rate</p>
              <p className="text-lg font-semibold">{input.ppp}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Conversion</p>
              <p className="text-lg font-semibold">
                1 {input.baseCurrency} = {input.ppp} {input.targetCurrency}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <CopyActions input={input} result={result} />
    </div>
  );
}

