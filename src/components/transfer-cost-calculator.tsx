import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { FileText } from "lucide-react";
import { zar } from "@/lib/format";

export function TransferCostCalculator() {
  const [price, setPrice] = useState<number>(2000000);

  const { transferDuty, conveyancerFees, totalCost } = useMemo(() => {
    let duty = 0;
    
    // SARS 2024 brackets (approx)
    if (price > 12100000) {
      duty = 1144000 + (price - 12100000) * 0.13;
    } else if (price > 2475000) {
      duty = 85250 + (price - 2475000) * 0.11;
    } else if (price > 1925000) {
      duty = 41250 + (price - 1925000) * 0.08;
    } else if (price > 1375000) {
      duty = 8250 + (price - 1375000) * 0.06;
    } else if (price > 1100000) {
      duty = (price - 1100000) * 0.03;
    }

    // Rough estimation for attorney/conveyancer and deeds office fees
    const conveyancerBase = price * 0.015; // 1.5% rule of thumb
    
    return {
      transferDuty: duty,
      conveyancerFees: conveyancerBase,
      totalCost: duty + conveyancerBase
    };
  }, [price]);

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm border border-border">
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
          <FileText className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Bond & Transfer Costs</h3>
          <p className="text-sm text-muted-foreground">Calculate the upfront fees required</p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="tc-price">Purchase Price</Label>
              <span className="font-semibold text-foreground">{zar(price)}</span>
            </div>
            <Slider
              id="tc-price"
              min={500000}
              max={30000000}
              step={50000}
              value={[price]}
              onValueChange={(vals) => setPrice(vals[0])}
              className="py-2"
            />
          </div>
        </div>

        <div className="rounded-xl bg-muted/50 p-6 space-y-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Upfront Costs</p>
            <p className="text-4xl font-extrabold text-foreground mt-2">{zar(totalCost)}</p>
          </div>
          
          <div className="space-y-3 border-t border-border pt-6">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">SARS Transfer Duty</span>
              <span className="font-medium text-foreground">{zar(transferDuty)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Estimated Conveyancing & Deeds Fees</span>
              <span className="font-medium text-foreground">{zar(conveyancerFees)}</span>
            </div>
          </div>
          
          <div className="pt-4 text-xs text-muted-foreground leading-relaxed">
            * Properties under R1,100,000 are exempt from SARS Transfer Duty. Conveyancing fees are estimated and depend on your chosen attorney.
          </div>
        </div>
      </div>
    </div>
  );
}
