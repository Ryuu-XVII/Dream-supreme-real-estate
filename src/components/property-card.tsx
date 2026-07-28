import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Bath, BedDouble, Ruler, MapPin, Heart } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { toggleSavedProperty } from "@/services/db/users";
import { zar } from "@/lib/format";
import type { Property } from "@/types/models";

export function PropertyCard({ property }: { property: Property }) {
  const { user } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user && property.id && user.savedProperties?.includes(property.id)) {
      setIsSaved(true);
    } else {
      setIsSaved(false);
    }
  }, [user, property.id]);

  const handleToggleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user || !property.id) {
      toast.error("Please sign in to save properties");
      return;
    }
    try {
      setSaving(true);
      const nowSaved = await toggleSavedProperty(user.uid, property.id);
      setIsSaved(nowSaved);
      toast.success(nowSaved ? "Saved to favourites" : "Removed from favourites");
    } catch (e) {
      toast.error("Failed to update favourites");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Link
      to="/properties/$id"
      params={{ id: property.id! }}
      className="group surface-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-(--shadow-lift)"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={property.media?.thumbnailUrl || property.media?.photoUrls?.[0] || "/placeholder.jpg"}
          alt={property.title}
          loading="lazy"
          width={1200}
          height={800}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className="bg-primary text-primary-foreground capitalize">
            {property.listingType === "sale" ? "For Sale" : "To Let"}
          </Badge>
          {property.status !== "available" && (
            <Badge variant="secondary" className="capitalize">{property.status.replace("_", " ")}</Badge>
          )}
        </div>
        <button
          onClick={handleToggleSave}
          disabled={saving}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background ${isSaved ? "text-red-500" : "text-muted-foreground hover:text-foreground"}`}
          aria-label={isSaved ? "Remove from favourites" : "Save to favourites"}
        >
          <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
        </button>
      </div>
      <div className="space-y-3 p-5">
        <div>
          <p className="text-lg font-bold text-foreground">
            {zar(property.listingPrice || property.rentAmount || 0)}
            {property.listingType === "rental" && (
              <span className="text-sm font-medium text-muted-foreground"> /month</span>
            )}
          </p>
          <p className="mt-1 line-clamp-1 text-sm font-semibold text-foreground">{property.title}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {property.location?.suburb || property.suburb}, {property.location?.city || property.city}
          </p>
        </div>
        <div className="flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-gold" /> {property.bedrooms} beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-gold" /> {property.bathrooms} baths
          </span>
          <span className="flex items-center gap-1.5">
            <Ruler className="h-4 w-4 text-gold" /> {property.sizeSqm || property.erfSizeSqm || 0} m²
          </span>
        </div>
      </div>
    </Link>
  );
}
