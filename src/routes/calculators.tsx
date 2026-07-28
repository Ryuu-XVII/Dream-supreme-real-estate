import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { BondCalculator } from "@/components/bond-calculator";
import { AffordabilityCalculator } from "@/components/affordability-calculator";
import { TransferCostCalculator } from "@/components/transfer-cost-calculator";

export const Route = createFileRoute("/calculators")({
  component: CalculatorsPage,
  head: () => ({
    meta: [
      { title: "Financial Calculators | Dream Supreme Properties" },
      { name: "description", content: "Calculate your bond repayments, affordability, and transfer costs." },
    ],
  }),
});

function CalculatorsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-12 sm:px-6 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Financial Calculators</h1>
          <p className="text-muted-foreground text-lg">
            Make informed decisions. Estimate your monthly repayments, find out how much you can afford, and calculate upfront transfer costs.
          </p>
        </div>

        <div className="space-y-12">
          <section>
            <BondCalculator propertyPrice={2500000} />
          </section>
          
          <section>
            <AffordabilityCalculator />
          </section>
          
          <section>
            <TransferCostCalculator />
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
