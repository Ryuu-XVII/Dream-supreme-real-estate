import { useState, useEffect } from "react";
import { toast } from "sonner";
import { CalendarClock, CheckCircle2, MapPin, User } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import type { Deal, ActivityLog } from "@/types/models";
import { shortDate, zar } from "@/lib/format";
import { listLogsForDeal, addActivityLog } from "@/services/db/activityLogs";
import { updateDealStage } from "@/services/db/deals";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth";

interface Props {
  deal: Deal;
  onOpenChange: (open: boolean) => void;
}

export function DealSheet({ deal, onOpenChange }: Props) {
  const { user } = useAuth();
  const [note, setNote] = useState("");
  const [activities, setActivities] = useState<ActivityLog[]>([]);

  useEffect(() => {
    if (deal.id) {
      listLogsForDeal(deal.id).then(setActivities).catch(console.error);
    }
  }, [deal.id]);

  const toggleMilestone = async (mKey: string) => {
    if (!user || !deal.id) return;
    const milestone = deal.milestones.find(m => m.key === mKey);
    const isDone = !!milestone?.completedAt;

    const updatedMilestones = deal.milestones.map(m => {
      if (m.key === mKey) {
        return { ...m, completedAt: isDone ? null : new Date().toISOString(), completedBy: isDone ? null : user.uid };
      }
      return m;
    });

    try {
      await updateDoc(doc(db, "deals", deal.id), {
        milestones: updatedMilestones,
        updatedAt: new Date().toISOString(),
        lastActivityAt: new Date().toISOString()
      });
      if (!isDone) toast.success(`${mKey.replace(/_/g, ' ')} completed`);
    } catch (error) {
      toast.error("Failed to update milestone");
    }
  };

  const logActivity = async () => {
    if (!note.trim() || !user || !deal.id) return;
    try {
      await addActivityLog(deal.id, note.trim(), user.name || user.uid);
      setNote("");
      toast.success("Note logged");
      // refresh logs
      listLogsForDeal(deal.id).then(setActivities);
    } catch (e) {
      toast.error("Failed to log activity");
    }
  };

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <Badge className="w-fit bg-primary text-primary-foreground capitalize">{deal.dealType} pipeline</Badge>
          <SheetTitle className="text-left">{deal.propertyAddressSnapshot}</SheetTitle>
          <SheetDescription className="text-left">
            {deal.primaryContactNameSnapshot} · {zar(deal.value)} · target {shortDate(deal.targetCloseDate)}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-8 px-4 pb-10">
          <section>
            <h3 className="mb-3 mt-4 text-sm font-semibold text-foreground">Milestone checklist</h3>
            <ul className="space-y-2">
              {deal.milestones.map((m) => {
                const done = !!m.completedAt;
                return (
                  <li key={m.key} className="flex items-center gap-3 rounded-lg border border-border p-2.5">
                    <Checkbox checked={done} onCheckedChange={() => toggleMilestone(m.key)} id={`ms-${m.key}`} />
                    <label
                      htmlFor={`ms-${m.key}`}
                      className={`flex-1 text-sm capitalize ${done ? "text-muted-foreground line-through" : "text-foreground"}`}
                    >
                      {m.key.replace(/_/g, ' ')}
                    </label>
                    {m.key === deal.stage && <Badge variant="secondary">Current</Badge>}
                  </li>
                );
              })}
            </ul>
          </section>

          <Separator />

          <section>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Activity log</h3>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Log a call, viewing or update…"
              rows={3}
            />
            <Button size="sm" className="mt-2" onClick={logActivity}>
              Log activity
            </Button>
            <ol className="mt-5 space-y-4 border-l border-border pl-5">
              {activities.map((a, idx) => (
                <li key={idx} className="relative">
                  <span className="absolute -left-6.75 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-soft">
                    <CheckCircle2 className="h-3 w-3 text-gold" />
                  </span>
                  <p className="text-sm text-foreground">{a.text}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {a.authorId} · {shortDate(a.createdAt)}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <div className="grid gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> {deal.propertyAddressSnapshot}
            </span>
            <span className="flex items-center gap-2">
              <User className="h-3.5 w-3.5" /> {deal.primaryContactNameSnapshot}
            </span>
            <span className="flex items-center gap-2">
              <CalendarClock className="h-3.5 w-3.5" /> Target close {shortDate(deal.targetCloseDate)}
            </span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
