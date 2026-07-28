import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { getUser } from "@/services/db/users";
import { listPropertiesByAgent } from "@/services/db/properties";
import { PropertyCard } from "@/components/property-card";
import type { UserProfile, Property } from "@/types/models";
import { User, Phone, Mail, Star, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/agents/$id")({
  component: AgentProfile,
});

function AgentProfile() {
  const { id } = Route.useParams();
  const [agent, setAgent] = useState<UserProfile | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getUser(id),
      listPropertiesByAgent(id)
    ]).then(([userData, props]) => {
      if (userData?.role === "agent") {
        setAgent(userData);
      }
      setProperties(props);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="max-w-7xl mx-auto px-4 py-12">Loading...</div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <SiteHeader />
        <div className="flex-1 max-w-7xl mx-auto px-4 py-12">
          Agent not found.
          <div className="mt-4">
            <Button asChild variant="outline">
              <Link to="/agents">View all agents</Link>
            </Button>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 space-y-12">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link to="/agents">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Agents
          </Link>
        </Button>

        <div className="surface-card rounded-2xl p-8 border border-border flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="h-32 w-32 shrink-0 rounded-full bg-muted flex items-center justify-center overflow-hidden">
            <User className="h-16 w-16 text-muted-foreground" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">{agent.name} {agent.surname}</h1>
              <Badge variant="secondary" className="mt-2">Dream Supreme Agent</Badge>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-1 text-gold">
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <span className="text-foreground font-semibold ml-2">5.0</span>
              <span className="text-muted-foreground text-sm ml-1">(12 verified reviews)</span>
            </div>

            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              With years of experience in luxury real estate, {agent.name} is dedicated to finding the perfect property for you. Expert in high-end residential sales and rentals across prime locations.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <Button asChild>
                <a href={`mailto:${agent.email}`}>
                  <Mail className="mr-2 h-4 w-4" /> Email {agent.name}
                </a>
              </Button>
              {agent.phone && (
                <Button variant="outline" asChild>
                  <a href={`tel:${agent.phone}`}>
                    <Phone className="mr-2 h-4 w-4" /> {agent.phone}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Properties listed by {agent.name}</h2>
          {properties.length === 0 ? (
            <p className="text-muted-foreground">No active listings at the moment.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {properties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
