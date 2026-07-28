import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, ShieldCheck, Handshake, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { PropertyCard } from "@/components/property-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { listProperties } from "@/services/db/properties";
import type { Property } from "@/types/models";

export const Route = createFileRoute("/")({
  component: HomePage,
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

const ANY = "any";

function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [location, setLocation] = useState(ANY);
  const [type, setType] = useState(ANY);
  const [maxPrice, setMaxPrice] = useState(ANY);
  const [beds, setBeds] = useState(ANY);
  const [query, setQuery] = useState("");

  useEffect(() => {
    // Only show available properties on the public storefront
    listProperties("available").then(setProperties).catch(console.error);
  }, []);

  const cities = useMemo(() => [...new Set(properties.map((p) => p.location?.city || p.city).filter((c): c is string => Boolean(c)))], [properties]);

  const results = useMemo(
    () =>
      properties.filter((p) => {
        const city = p.location?.city || p.city;
        const address = p.location?.streetAddress || p.address || "";
        const suburb = p.location?.suburb || p.suburb || "";
        
        if (location !== ANY && city !== location) return false;
        if (type !== ANY && p.listingType !== type) return false;
        if (beds !== ANY && p.bedrooms < Number(beds)) return false;
        const price = p.listingPrice || p.rentAmount || 0;
        if (maxPrice !== ANY && price > Number(maxPrice)) return false;
        if (query && !`${p.title} ${address} ${suburb}`.toLowerCase().includes(query.toLowerCase()))
          return false;
        return true;
      }),
    [location, type, beds, maxPrice, query, properties],
  );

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
        <div className="bg-card text-card-foreground rounded-xl shadow-lg border border-border grid gap-4 p-6 md:grid-cols-5 md:items-end">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Location</Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>All locations</SelectItem>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Property type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Sale & Rental</SelectItem>
                <SelectItem value="sale">For Sale</SelectItem>
                <SelectItem value="rental">Rental</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Max price</Label>
            <Select value={maxPrice} onValueChange={setMaxPrice}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any price</SelectItem>
                <SelectItem value="50000">Up to R50 000 p/m</SelectItem>
                <SelectItem value="7000000">Up to R7m</SelectItem>
                <SelectItem value="15000000">Up to R15m</SelectItem>
                <SelectItem value="30000000">Up to R30m</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Bedrooms</Label>
            <Select value={beds} onValueChange={setBeds}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
                <SelectItem value="5">5+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Keyword</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Suburb or street"
                className="pl-9"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="listings" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Featured properties</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "listing" : "listings"} matching your search
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              setLocation(ANY);
              setType(ANY);
              setMaxPrice(ANY);
              setBeds(ANY);
              setQuery("");
            }}
          >
            Reset filters
          </Button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        {results.length === 0 && (
          <p className="mt-16 text-center text-sm text-muted-foreground">
            No properties match those filters yet — try widening your search.
          </p>
        )}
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

      <SiteFooter />
    </div>
  );
}
