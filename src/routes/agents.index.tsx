import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { listAgents } from "@/services/db/users";
import type { UserProfile } from "@/types/models";
import { User, Phone, Mail, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/agents/")({
  component: AgentsDirectory,
  head: () => ({
    meta: [{ title: "Our Agents | Dream Supreme Properties" }],
  }),
});

function AgentsDirectory() {
  const [agents, setAgents] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listAgents().then((data) => {
      setAgents(data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-12 sm:px-6">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <h1 className="text-4xl font-extrabold text-foreground">Meet Our Agents</h1>
          <p className="text-muted-foreground text-lg">
            Our luxury property specialists are ready to help you find your dream home.
          </p>
        </div>

        {loading ? (
          <div>Loading agents...</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map(agent => (
              <div key={agent.id} className="surface-card rounded-2xl p-6 border border-border flex flex-col items-center text-center">
                <div className="h-24 w-24 rounded-full bg-muted overflow-hidden mb-4 flex items-center justify-center">
                  <User className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-xl font-bold text-foreground">{agent.name} {agent.surname}</h2>
                <div className="flex items-center gap-1 text-gold my-2">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-muted-foreground text-xs ml-1">(12 reviews)</span>
                </div>
                <div className="space-y-2 mt-4 text-sm w-full">
                  <a href={`mailto:${agent.email}`} className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground">
                    <Mail className="h-4 w-4" /> {agent.email}
                  </a>
                  {agent.phone && (
                    <a href={`tel:${agent.phone}`} className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground">
                      <Phone className="h-4 w-4" /> {agent.phone}
                    </a>
                  )}
                </div>
                <Button asChild className="w-full mt-6" variant="secondary">
                  <Link to="/agents/$id" params={{ id: agent.id! }}>View Profile</Link>
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
