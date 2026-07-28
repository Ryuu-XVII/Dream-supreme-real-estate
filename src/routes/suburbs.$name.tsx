import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { PropertyCard } from "@/components/property-card";
import { PropertyCardSkeleton } from "@/components/property-card-skeleton";
import { listProperties } from "@/services/db/properties";
import type { Property } from "@/types/models";
import { MapPin, Users, School, ShieldCheck, Home } from "lucide-react";

export const Route = createFileRoute("/suburbs/$name")({
  component: SuburbGuide,
});

function SuburbGuide() {
  const { name } = Route.useParams();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // Decode the URL parameter (e.g. "Camps%20Bay" -> "Camps Bay")
  const decodedName = decodeURIComponent(name);

  useEffect(() => {
    listProperties("available")
      .then((allProps) => {
        // Filter properties by this suburb
        const filtered = allProps.filter(
          (p) =>
            p.location?.suburb?.toLowerCase() === decodedName.toLowerCase() ||
            p.suburb?.toLowerCase() === decodedName.toLowerCase()
        );
        setProperties(filtered);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [decodedName]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 pb-20">
        {/* Suburb Hero */}
        <div className="relative bg-black pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80"
              alt={`${decodedName} neighborhood`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
          <div className="relative max-w-5xl mx-auto text-center">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4">
              {decodedName}
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5 text-gold" />
              Area Guide & Property Listings
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
          <div className="bg-card shadow-xl rounded-2xl border border-border p-8 grid sm:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Home className="h-4 w-4" /> Available Properties
              </p>
              <p className="text-2xl font-bold">{loading ? "-" : properties.length}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" /> Demographics
              </p>
              <p className="text-lg font-medium">Families & Professionals</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <School className="h-4 w-4" /> Top Schools
              </p>
              <p className="text-lg font-medium">Excellent</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Safety Rating
              </p>
              <p className="text-lg font-medium">High</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <h2 className="text-3xl font-bold mb-8">Properties in {decodedName}</h2>
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          ) : properties.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {properties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted/30 rounded-2xl border border-border border-dashed">
              <Home className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold">No properties found</h3>
              <p className="text-muted-foreground mt-2">
                There are currently no listings available in {decodedName}.
              </p>
              <Link to="/valuation" className="mt-6 inline-block text-primary hover:underline">
                Want to sell your property here? Get a free valuation.
              </Link>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
