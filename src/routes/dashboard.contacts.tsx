import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { listContactsByAgent } from "@/services/db/contacts";
import type { Contact } from "@/types/models";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/dashboard/contacts")({
  component: ContactsPage,
});

const TYPES = ["all", "buyer", "tenant", "landlord", "seller"];

function ContactsPage() {
  const { user } = useAuth();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [type, setType] = useState<string>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (user) {
      listContactsByAgent(user.uid).then(setContacts).catch(console.error);
    }
  }, [user]);

  const rows = useMemo(
    () =>
      contacts.filter((c) => {
        if (type !== "all" && c.type !== type) return false;
        if (query && !`${c.name} ${c.email} ${c.notes}`.toLowerCase().includes(query.toLowerCase()))
          return false;
        return true;
      }),
    [type, query, contacts],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Contacts</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows.length} buyers, tenants, landlords and sellers
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search contacts"
              className="w-56 pl-9"
            />
          </div>
          <Tabs value={type} onValueChange={setType}>
            <TabsList>
              {TYPES.map((t) => (
                <TabsTrigger key={t} value={t} className="capitalize">{t}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((c) => (
          <article key={c.id} className="surface-card space-y-3 p-5">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-sm text-primary-foreground">
                  {c.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-semibold text-foreground">{c.name}</p>
                <Badge variant="secondary" className="mt-0.5 capitalize">{c.type}</Badge>
              </div>
            </div>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-gold" /> <span className="truncate">{c.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-gold" /> {c.phone}
              </p>
            </div>
            <p className="border-t border-border pt-3 text-sm text-foreground">{c.notes}</p>
          </article>
        ))}
      </div>
      {rows.length === 0 && (
        <p className="py-16 text-center text-sm text-muted-foreground">No contacts match that search.</p>
      )}
    </div>
  );
}
