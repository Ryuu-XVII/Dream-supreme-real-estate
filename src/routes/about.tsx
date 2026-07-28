import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { ShieldCheck, Users, Trophy, Building2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-6">About Dream Supreme</h1>
        <p className="text-xl text-muted-foreground mb-16 leading-relaxed">
          Founded in 2012, Dream Supreme Properties is South Africa's premier luxury real estate agency, specializing in high-end residential sales and rentals across Sandton, Cape Town's Atlantic Seaboard, and the KZN North Coast.
        </p>
        
        <div className="grid gap-12 sm:grid-cols-2 mt-12">
          <div>
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Trophy className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Excellence in Service</h3>
            <p className="text-muted-foreground">We pride ourselves on delivering an unparalleled, discreet, and bespoke service to our discerning clientele.</p>
          </div>
          <div>
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Expert Agents</h3>
            <p className="text-muted-foreground">Our team consists of industry veterans with deep market knowledge and a proven track record of closing high-value deals.</p>
          </div>
          <div>
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Curated Portfolio</h3>
            <p className="text-muted-foreground">We only list properties that meet our stringent criteria for luxury, design, and location.</p>
          </div>
          <div>
            <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Trust & Integrity</h3>
            <p className="text-muted-foreground">Transparency and honesty form the cornerstone of every transaction we facilitate.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
