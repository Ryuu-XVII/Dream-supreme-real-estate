import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";
import { zar } from "@/lib/format";

interface BondCalculatorProps {
  propertyPrice?: number;
}

export function BondCalculator({ propertyPrice = 2000000 }: BondCalculatorProps) {
  const [price, setPrice] = useState<number>(propertyPrice);
  const [deposit, setDeposit] = useState<number>(0);
  const [interestRate, setInterestRate] = useState<number>(11.75);
  const [termYears, setTermYears] = useState<number>(20);

  const { monthlyRepayment, totalInterest, totalPayment } = useMemo(() => {
    const principal = price - deposit;
    if (principal <= 0) {
      return { monthlyRepayment: 0, totalInterest: 0, totalPayment: 0 };
    }

    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = termYears * 12;

    if (monthlyRate === 0) {
      return {
        monthlyRepayment: principal / numberOfPayments,
        totalInterest: 0,
        totalPayment: principal,
      };
    }

    const compoundedRate = Math.pow(1 + monthlyRate, numberOfPayments);
    const monthlyRepayment = (principal * monthlyRate * compoundedRate) / (compoundedRate - 1);
    const totalPayment = monthlyRepayment * numberOfPayments;
    const totalInterest = totalPayment - principal;

    return { monthlyRepayment, totalInterest, totalPayment };
  }, [price, deposit, interestRate, termYears]);

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm border border-border">
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
          <Calculator className="h-5 w-5 text-gold" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Bond Calculator</h3>
          <p className="text-sm text-muted-foreground">Estimate your monthly repayments</p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="price">Purchase Price</Label>
              <span className="font-semibold text-foreground">{zar(price)}</span>
            </div>
            <Slider
              id="price"
              min={100000}
              max={30000000}
              step={50000}
              value={[price]}
              onValueChange={(vals) => setPrice(vals[0])}
              className="py-2"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="deposit">Deposit Amount</Label>
              <span className="font-semibold text-foreground">{zar(deposit)}</span>
            </div>
            <Slider
              id="deposit"
              min={0}
              max={price}
              step={10000}
              value={[deposit]}
              onValueChange={(vals) => setDeposit(vals[0])}
              className="py-2"
            />
            <div className="text-right text-xs text-muted-foreground">
              {((deposit / price) * 100).toFixed(1)}% deposit
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="rate">Interest Rate (%)</Label>
              <Input
                id="rate"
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
              <Label htmlFor="term">Term (Years)</Label>
              <span className="font-semibold text-foreground">{termYears} years</span>
            </div>
            <Slider
              id="term"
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
            <p className="text-sm font-medium text-muted-foreground">Monthly Repayment</p>
            <p className="text-4xl font-extrabold text-foreground mt-2">{zar(monthlyRepayment)}</p>
          </div>
          
          <div className="space-y-3 border-t border-border pt-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Principal Loan Amount</span>
              <span className="font-medium text-foreground">{zar(price - deposit)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Interest over {termYears} years</span>
              <span className="font-medium text-foreground">{zar(totalInterest)}</span>
            </div>
            <div className="flex justify-between text-sm pt-3 border-t border-border/50">
              <span className="font-semibold text-foreground">Total Amount Payable</span>
              <span className="font-semibold text-foreground">{zar(totalPayment)}</span>
            </div>
          </div>
          
          <div className="pt-4 text-xs text-muted-foreground leading-relaxed">
            * This is an estimate based on the prime lending rate. Actual bond rates may vary depending on your credit profile and financial institution. Excludes transfer and bond registration costs.
          </div>
        </div>
      </div>
    </div>
  );
}
