import { useState } from "react";
import { toast } from "sonner";
import { CalendarClock, CheckCircle2, FileText, MapPin, User } from "lucide-react";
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
import { DOCUMENT_CHECKLIST, MILESTONES } from "@/config/milestones";
import type { Deal } from "@/data/mock";
import { shortDate, zar } from "@/lib/format";

interface Props {
  deal: Deal | null;
  onOpenChange: (open: boolean) => void;
  onUpdate: (deal: Deal) => void;
}

export function DealSheet({ deal, onOpenChange, onUpdate }: Props) {
  const [note, setNote] = useState("");
  if (!deal) return null;

  const milestones = MILESTONES[deal.pipeline];
  const docs = DOCUMENT_CHECKLIST[deal.pipeline];

  const toggleMilestone = (m: string) => {
    const done = deal.completedMilestones.includes(m);
    const completedMilestones = done
      ? deal.completedMilestones.filter((x) => x !== m)
      : [...deal.completedMilestones, m];
    onUpdate({
      ...deal,
      completedMilestones,
      lastActivity: new Date().toISOString(),
      activity: done
        ? deal.activity
        : [
            {
              id: crypto.randomUUID(),
              at: new Date().toISOString(),
              author: "Jane Agent",
              note: `Milestone completed: ${m}`,
            },
            ...deal.activity,
          ],
    });
    if (!done) toast.success(`${m} completed`, { description: "Completion time recorded." });
  };

  const toggleDoc = (d: string) => {
    const has = deal.documents.includes(d);
    onUpdate({
      ...deal,
      documents: has ? deal.documents.filter((x) => x !== d) : [...deal.documents, d],
    });
  };

  const addNote = () => {
    if (!note.trim()) return;
    onUpdate({
      ...deal,
      lastActivity: new Date().toISOString(),
      activity: [
        { id: crypto.randomUUID(), at: new Date().toISOString(), author: "Jane Agent", note: note.trim() },
        ...deal.activity,
      ],
    });
    setNote("");
    toast.success("Note logged");
  };

  return (
    <Sheet open={!!deal} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <Badge className="w-fit bg-primary text-primary-foreground">{deal.pipeline} pipeline</Badge>
          <SheetTitle className="text-left">{deal.propertyAddress}</SheetTitle>
          <SheetDescription className="text-left">
            {deal.clientName} · {zar(deal.value)} · target {shortDate(deal.targetClose)}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-8 px-4 pb-10">
          <section>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Milestone checklist</h3>
            <ul className="space-y-2">
              {milestones.map((m) => {
                const done = deal.completedMilestones.includes(m);
                return (
                  <li key={m} className="flex items-center gap-3 rounded-lg border border-border p-2.5">
                    <Checkbox checked={done} onCheckedChange={() => toggleMilestone(m)} id={`ms-${m}`} />
                    <label
                      htmlFor={`ms-${m}`}
                      className={`flex-1 text-sm ${done ? "text-muted-foreground line-through" : "text-foreground"}`}
                    >
                      {m}
                    </label>
                    {m === deal.stage && <Badge variant="secondary">Current</Badge>}
                  </li>
                );
              })}
            </ul>
          </section>

          <Separator />

          <section>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Documents & photos</h3>
            <ul className="grid gap-2">
              {docs.map((d) => (
                <li key={d} className="flex items-center gap-3 text-sm">
                  <Checkbox
                    id={`doc-${d}`}
                    checked={deal.documents.includes(d)}
                    onCheckedChange={() => toggleDoc(d)}
                  />
                  <label htmlFor={`doc-${d}`} className="flex items-center gap-2 text-foreground">
                    <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                    {d}
                  </label>
                </li>
              ))}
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
            <Button size="sm" className="mt-2" onClick={addNote}>
              Log activity
            </Button>
            <ol className="mt-5 space-y-4 border-l border-border pl-5">
              {deal.activity.map((a) => (
                <li key={a.id} className="relative">
                  <span className="absolute -left-[27px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-soft">
                    <CheckCircle2 className="h-3 w-3 text-gold" />
                  </span>
                  <p className="text-sm text-foreground">{a.note}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {a.author} · {shortDate(a.at)}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <div className="grid gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> {deal.propertyAddress}
            </span>
            <span className="flex items-center gap-2">
              <User className="h-3.5 w-3.5" /> {deal.clientName}
            </span>
            <span className="flex items-center gap-2">
              <CalendarClock className="h-3.5 w-3.5" /> Target close {shortDate(deal.targetClose)}
            </span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
