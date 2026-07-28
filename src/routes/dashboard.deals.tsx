import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { AlertTriangle, CalendarClock, GripVertical, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DealSheet } from "@/components/deal-sheet";
import { MILESTONES, PIPELINE_TYPES, type PipelineType } from "@/config/milestones";
import { DEALS, type Deal } from "@/data/mock";
import { daysSince, shortDate, zar } from "@/lib/format";

export const Route = createFileRoute("/dashboard/deals")({
  component: DealsPage,
});

function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>(DEALS);
  const [pipeline, setPipeline] = useState<PipelineType>("Sale");
  const [openDealId, setOpenDealId] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<string | null>(null);

  const visible = useMemo(() => deals.filter((d) => d.pipeline === pipeline), [deals, pipeline]);
  const openDeal = deals.find((d) => d.id === openDealId) ?? null;
  const pipelineValue = visible.reduce((sum, d) => sum + d.value, 0);
  const stalled = visible.filter((d) => daysSince(d.lastActivity) > 14).length;

  const updateDeal = (updated: Deal) =>
    setDeals((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));

  const drop = (stage: string) => {
    setOverStage(null);
    if (!dragId) return;
    const deal = deals.find((d) => d.id === dragId);
    setDragId(null);
    if (!deal || deal.stage === stage) return;
    updateDeal({
      ...deal,
      stage,
      lastActivity: new Date().toISOString(),
      activity: [
        {
          id: crypto.randomUUID(),
          at: new Date().toISOString(),
          author: "Jane Agent",
          note: `Deal moved to ${stage}.`,
        },
        ...deal.activity,
      ],
    });
    toast.success(`Moved to ${stage}`, { description: deal.propertyAddress });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Deal pipeline</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {visible.length} active {pipeline.toLowerCase()} deals · {zar(pipelineValue)} in play
            {stalled > 0 && <span className="text-warning"> · {stalled} stalled</span>}
          </p>
        </div>
        <Tabs value={pipeline} onValueChange={(v) => setPipeline(v as PipelineType)}>
          <TabsList>
            {PIPELINE_TYPES.map((t) => (
              <TabsTrigger key={t} value={t}>
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
        <div className="flex min-w-max gap-4">
          {MILESTONES[pipeline].map((stage) => {
            const stageDeals = visible.filter((d) => d.stage === stage);
            return (
              <section
                key={stage}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOverStage(stage);
                }}
                onDragLeave={() => setOverStage((s) => (s === stage ? null : s))}
                onDrop={() => drop(stage)}
                className={`w-72 shrink-0 rounded-xl border p-3 transition-colors ${
                  overStage === stage ? "border-gold bg-gold-soft/40" : "border-border bg-secondary/60"
                }`}
              >
                <header className="mb-3 flex items-center justify-between px-1">
                  <h2 className="text-sm font-semibold text-foreground">{stage}</h2>
                  <Badge variant="secondary">{stageDeals.length}</Badge>
                </header>
                <div className="space-y-3">
                  {stageDeals.map((deal) => {
                    const isStalled = daysSince(deal.lastActivity) > 14;
                    return (
                      <article
                        key={deal.id}
                        draggable
                        onDragStart={() => setDragId(deal.id)}
                        onDragEnd={() => setDragId(null)}
                        onClick={() => setOpenDealId(deal.id)}
                        className={`surface-card cursor-pointer p-3 transition-shadow hover:shadow-[var(--shadow-lift)] ${
                          dragId === deal.id ? "opacity-50" : ""
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-foreground">
                              {deal.propertyAddress}
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                              <User className="h-3 w-3" /> {deal.clientName}
                            </p>
                            <p className="mt-2 text-sm font-bold text-foreground">{zar(deal.value)}</p>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                              <CalendarClock className="h-3 w-3" /> {shortDate(deal.targetClose)}
                            </p>
                            {isStalled && (
                              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-warning/15 px-2 py-0.5 text-[11px] font-medium text-warning">
                                <AlertTriangle className="h-3 w-3" /> Stalled{" "}
                                {daysSince(deal.lastActivity)}d
                              </span>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                  {stageDeals.length === 0 && (
                    <p className="rounded-lg border border-dashed border-border px-3 py-6 text-center text-xs text-muted-foreground">
                      Drop a deal here
                    </p>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <DealSheet
        deal={openDeal}
        onOpenChange={(open) => !open && setOpenDealId(null)}
        onUpdate={updateDeal}
      />
    </div>
  );
}
