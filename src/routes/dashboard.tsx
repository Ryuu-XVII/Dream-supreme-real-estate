import { Link, Outlet, createFileRoute, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Bell, Building2, Contact2, KanbanSquare, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
  head: () => ({
    meta: [
      { title: "Agent Workspace | Dream Supreme Properties" },
      { name: "description", content: "Deal pipeline, property inventory and contacts for Dream Supreme agents." },
      { name: "robots", content: "noindex" },
    ],
  }),
});

const NAV = [
  { to: "/dashboard/deals", label: "Deals", icon: KanbanSquare },
  { to: "/dashboard/properties", label: "Properties", icon: Building2 },
  { to: "/dashboard/contacts", label: "Contacts", icon: Contact2 },
] as const;

function QuickCreate({ label, title }: { label: string; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant={label.includes("Deal") ? "default" : "secondary"}>
          <Plus className="h-4 w-4" /> {label}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Capture the essentials — you can enrich the record later.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="qc-title">{label.includes("Deal") ? "Client name" : "Street address"}</Label>
            <Input id="qc-title" placeholder={label.includes("Deal") ? "e.g. Thabo Mokoena" : "e.g. 12 Maude Street"} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="qc-value">{label.includes("Deal") ? "Deal value (ZAR)" : "Asking price (ZAR)"}</Label>
            <Input id="qc-value" type="number" placeholder="0" />
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={() => {
              setOpen(false);
              toast.success(`${title} saved`, { description: "Mock record created for this demo." });
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DashboardLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-60 shrink-0 flex-col bg-sidebar p-4 text-sidebar-foreground md:flex">
        <Link to="/" className="mb-8 flex items-center gap-2.5 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-accent">
            <Building2 className="h-5 w-5 text-gold" />
          </span>
          <span className="text-sm font-bold leading-tight">
            Dream Supreme
            <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-sidebar-foreground/60">
              Workspace
            </span>
          </span>
        </Link>
        <nav className="space-y-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith(to)
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <Link
          to="/"
          className="mt-auto rounded-lg px-3 py-2 text-xs text-sidebar-foreground/60 hover:text-sidebar-foreground"
        >
          ← View public site
        </Link>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b border-border bg-card px-4 py-3">
          <div className="relative min-w-[180px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search deals, properties, contacts…" className="pl-9" />
          </div>
          <QuickCreate label="New Deal" title="New deal" />
          <QuickCreate label="New Property" title="New property" />
          <Button variant="ghost" size="icon" className="relative" aria-label="Notifications"
            onClick={() => toast("3 unread notifications", { description: "2 stalled deals · 1 new enquiry" })}>
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold" />
          </Button>
          <div className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-3">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-primary text-xs text-primary-foreground">JA</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-foreground">Jane Agent</span>
            <Badge variant="secondary" className="hidden sm:inline-flex">Principal</Badge>
          </div>
        </header>

        <nav className="flex gap-1 border-b border-border bg-card px-4 py-2 md:hidden">
          {NAV.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                pathname.startsWith(to) ? "bg-secondary text-foreground" : "text-muted-foreground"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <main className="min-w-0 flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
