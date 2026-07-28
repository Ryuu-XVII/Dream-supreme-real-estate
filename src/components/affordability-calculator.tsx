import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet } from "lucide-react";
import { zar } from "@/lib/format";

export function AffordabilityCalculator() {
  const [grossIncome, setGrossIncome] = useState<number>(50000);
  const [totalExpenses, setTotalExpenses] = useState<number>(20000);
  const [interestRate, setInterestRate] = useState<number>(11.75);
  const [termYears, setTermYears] = useState<number>(20);

  const { maxBondAmount, maxMonthlyRepayment } = useMemo(() => {
    // Basic rule: Max 30% of gross income OR net disposable income (Income - Expenses)
    const disposableIncome = Math.max(0, grossIncome - totalExpenses);
    const thirtyPercentGross = grossIncome * 0.3;
    const maxRepayment = Math.min(disposableIncome, thirtyPercentGross);

    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = termYears * 12;

    if (monthlyRate === 0 || maxRepayment <= 0) {
      return {
        maxBondAmount: maxRepayment * numberOfPayments,
        maxMonthlyRepayment: maxRepayment,
      };
    }

    const compoundedRate = Math.pow(1 + monthlyRate, numberOfPayments);
    // Formula: P = M * [ (1 + r)^n - 1 ] / [ r(1 + r)^n ]
    const maxBond = maxRepayment * ((compoundedRate - 1) / (monthlyRate * compoundedRate));

    return { 
      maxBondAmount: maxBond, 
      maxMonthlyRepayment: maxRepayment 
    };
  }, [grossIncome, totalExpenses, interestRate, termYears]);

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm border border-border">
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
          <Wallet className="h-5 w-5 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Affordability Calculator</h3>
          <p className="text-sm text-muted-foreground">See how much you can afford to borrow</p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="income">Gross Monthly Income</Label>
              <span className="font-semibold text-foreground">{zar(grossIncome)}</span>
            </div>
            <Slider
              id="income"
              min={10000}
              max={250000}
              step={1000}
              value={[grossIncome]}
              onValueChange={(vals) => setGrossIncome(vals[0])}
              className="py-2"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="expenses">Total Monthly Expenses</Label>
              <span className="font-semibold text-foreground">{zar(totalExpenses)}</span>
            </div>
            <Slider
              id="expenses"
              min={0}
              max={grossIncome}
              step={1000}
              value={[totalExpenses]}
              onValueChange={(vals) => setTotalExpenses(vals[0])}
              className="py-2"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="afford-rate">Interest Rate (%)</Label>
              <Input
                id="afford-rate"
                type="number"
                step="0.01"
                min="1"
                max="30"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-24 text-right"
              />
            </div>
            <Slider
              min={5}
              max={15}
              step={0.25}
              value={[interestRate]}
              onValueChange={(vals) => setInterestRate(vals[0])}
              className="py-2"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="afford-term">Term (Years)</Label>
              <span className="font-semibold text-foreground">{termYears} years</span>
            </div>
            <Slider
              id="afford-term"
              min={5}
              max={30}
              step={5}
              value={[termYears]}
              onValueChange={(vals) => setTermYears(vals[0])}
              className="py-2"
            />
          </div>
        </div>

        <div className="rounded-xl bg-muted/50 p-6 space-y-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Estimated Max Bond Amount</p>
            <p className="text-4xl font-extrabold text-foreground mt-2">{zar(maxBondAmount)}</p>
          </div>
          
          <div className="space-y-3 border-t border-border pt-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Max Monthly Repayment</span>
              <span className="font-medium text-foreground">{zar(maxMonthlyRepayment)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Disposable Income</span>
              <span className="font-medium text-foreground">{zar(grossIncome - totalExpenses)}</span>
            </div>
          </div>
          
          <div className="pt-4 text-xs text-muted-foreground leading-relaxed">
            * This calculation uses a conservative metric capping repayments at 30% of gross income or your disposable income, whichever is lower. Banks will perform their own comprehensive affordability assessments.
          </div>
        </div>
      </div>
    </div>
  );
}
