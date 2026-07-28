import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Handshake, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { PropertyFilters } from "@/components/property-filters";
import { PropertyCard } from "@/components/property-card";
import { listProperties } from "@/services/db/properties";
import type { Property } from "@/types/models";

const ANY = "any";

type HomeSearch = {
  location?: string;
  type?: string;
  maxPrice?: string;
  beds?: string;
  query?: string;
};

export const Route = createFileRoute("/")({
  component: HomePage,
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    return {
      location: (search.location as string) || ANY,
      type: (search.type as string) || ANY,
      maxPrice: (search.maxPrice as string) || ANY,
      beds: (search.beds as string) || ANY,
      query: (search.query as string) || "",
    };
  },
  head: () => ({
    meta: [
      { title: "Dream Supreme Properties | Luxury Homes in SA" },
      {
        name: "description",
        content:
          "Browse premium homes for sale and to let in Sandton, Camps Bay and Ballito. Find your supreme living space with Dream Supreme Properties.",
      },
      { property: "og:title", content: "Dream Supreme Properties | Luxury Homes in SA" },
      {
        property: "og:description",
        content: "Premium South African property sales and rentals, curated by expert agents.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [recentProperties, setRecentProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listProperties("available")
      .then((props) => {
        setProperties(props);
        try {
          const recentIds = JSON.parse(localStorage.getItem("recentProperties") || "[]");
          const recents = recentIds
            .map((id: string) => props.find((p) => p.id === id))
            .filter(Boolean) as Property[];
          setRecentProperties(recents);
        } catch (e) {
          console.error("Failed to parse recent properties", e);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Luxury villa at dusk with infinity pool"
          width={1600}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-soft">
            Sandton · Cape Town · Ballito
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-primary-foreground sm:text-6xl">
            Find Your <span className="text-gradient-gold">Supreme</span> Living Space
          </h1>
          <p className="mt-5 max-w-xl text-base text-primary-foreground/80">
            Handpicked luxury homes and rentals, managed end-to-end by agents who close.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6">
        <PropertyFilters properties={properties} loading={loading} />
      </section>

      <section id="why-us" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Vetted listings", body: "Every mandate is verified, FICA-compliant and photographed to executive standard." },
            { icon: Handshake, title: "Deal-managed", body: "Your agent tracks each milestone from first viewing to key handover." },
            { icon: TrendingUp, title: "Market intelligence", body: "Pricing guided by live suburb data across Gauteng, the Cape and KZN." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold-soft">
                <Icon className="h-5 w-5 text-gold" />
              </span>
              <div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {recentProperties.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 border-b border-border">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-6">Recently Viewed</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
