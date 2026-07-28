import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { PropertyFilters } from "@/components/property-filters";
import { listProperties } from "@/services/db/properties";
import type { Property } from "@/types/models";

export const Route = createFileRoute("/rent")({
  component: RentPage,
  head: () => ({
    meta: [
      { title: "Properties to Rent | Dream Supreme Properties" },
      { name: "description", content: "Find premium rental properties across Sandton, Cape Town and Ballito." },
      { property: "og:title", content: "Properties to Rent | Dream Supreme Properties" },
    ],
    links: [{ rel: "canonical", href: "/rent" }],
  }),
});

function RentPage() {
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
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Properties to Rent</h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Premium rentals managed end-to-end — move in stress-free.
          </p>
        </div>
        <PropertyFilters
          properties={properties}
          defaultListingType="rental"
          title="To Let"
          loading={loading}
        />
      </section>
      <SiteFooter />
    </div>
  );
}
