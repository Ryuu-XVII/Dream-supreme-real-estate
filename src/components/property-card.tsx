import { Link } from "@tanstack/react-router";
import { Bath, BedDouble, Ruler, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { zar } from "@/lib/format";
import type { Property } from "@/data/mock";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      to="/properties/$id"
      params={{ id: property.id }}
      className="group surface-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          width={1200}
          height={800}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className="bg-primary text-primary-foreground">
            {property.listingType === "Sale" ? "For Sale" : "To Let"}
          </Badge>
          {property.status !== "Available" && (
            <Badge variant="secondary">{property.status}</Badge>
          )}
        </div>
      </div>
      <div className="space-y-3 p-5">
        <div>
          <p className="text-lg font-bold text-foreground">
            {zar(property.price)}
            {property.listingType === "Rental" && (
              <span className="text-sm font-medium text-muted-foreground"> /month</span>
            )}
          </p>
          <p className="mt-1 line-clamp-1 text-sm font-semibold text-foreground">{property.title}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {property.suburb}, {property.city}
          </p>
        </div>
        <div className="flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-gold" /> {property.beds} beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-gold" /> {property.baths} baths
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler className="h-4 w-4 text-gold" /> {property.sqm} m²
          </span>
        </div>
      </div>
    </Link>
  );
}
