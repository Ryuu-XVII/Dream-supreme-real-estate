import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { PropertyFilters } from "@/components/property-filters";
import { listProperties } from "@/services/db/properties";
import type { Property } from "@/types/models";

export const Route = createFileRoute("/buy")({
  component: BuyPage,
  head: () => ({
    meta: [
      { title: "Properties for Sale | Dream Supreme Properties" },
      { name: "description", content: "Browse luxury properties for sale across Sandton, Cape Town and Ballito." },
      { property: "og:title", content: "Properties for Sale | Dream Supreme Properties" },
    ],
    links: [{ rel: "canonical", href: "/buy" }],
  }),
});

function BuyPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listProperties("available")
      .then(setProperties)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="mb-6">
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Properties for Sale</h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Discover your perfect home — from city penthouses to coastal estates.
          </p>
        </div>
        <PropertyFilters
          properties={properties}
          defaultListingType="sale"
          title="For Sale"
          loading={loading}
        />
      </section>
      <SiteFooter />
    </div>
  );
}
