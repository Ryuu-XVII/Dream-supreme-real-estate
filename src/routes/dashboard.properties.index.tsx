import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ImagePlus, LayoutGrid, Plus, Rows3, Bed, Bath, Square, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Property, PropertyStatus } from "@/types/models";
import { zar } from "@/lib/format";
import { listPropertiesByAgent } from "@/services/db/properties";

export const Route = createFileRoute("/dashboard/properties/")({
  component: PropertiesPage,
});

const STATUSES: PropertyStatus[] = ["available", "under_offer", "rented", "sold", "off_market"];

function PropertiesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState<string>("all");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      if (!user) return;
      try {
        const props = await listPropertiesByAgent(user.uid);
        setProperties(props);
      } catch (error) {
        console.error("Error fetching properties:", error);
        toast.error("Failed to load properties from database");
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [user]);

  const rows = useMemo(
    () => properties.filter((p) => status === "all" || p.status === status),
    [status, properties],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Property inventory</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} properties on your books</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon" aria-label="Grid view" onClick={() => setView("grid")}>
            <LayoutGrid className={`h-4 w-4 ${view === "grid" ? "text-gold" : ""}`} />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Table view" onClick={() => setView("table")}>
            <Rows3 className={`h-4 w-4 ${view === "table" ? "text-gold" : ""}`} />
          </Button>
          <Button 
            className="bg-gold text-white hover:bg-gold-soft hover:text-gold"
            onClick={() => navigate({ to: '/dashboard/properties/new' })}
          >
            <Plus className="mr-2 h-4 w-4" /> Add Property
          </Button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((p) => (
            <article key={p.id} className="surface-card overflow-hidden">
              <div className="relative aspect-16/10 w-full overflow-hidden">
                <img
                  src={p.media?.photoUrls?.[0] || "/placeholder.svg"}
                  alt={p.title}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="w-full object-cover"
                />
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-foreground">{zar(p.listingPrice || p.rentAmount || 0)}</p>
                  <Badge variant="outline" className="capitalize">{p.listingType}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Bed className="h-4 w-4" /> {p.bedrooms}</span>
                  <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> {p.bathrooms}</span>
                  <span className="flex items-center gap-1.5"><Square className="h-4 w-4" /> {p.sizeSqm}m²</span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{p.location?.streetAddress || p.address}</p>
                <Button asChild variant="outline" size="sm" className="w-full mt-2">
                  <Link to="/dashboard/properties/$id/edit" params={{ id: p.id! }}>
                    <Pencil className="h-3 w-3 mr-2" /> Edit
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="surface-card overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Address</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Beds / Baths</TableHead>
                <TableHead>Size</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.location?.streetAddress || p.address}</TableCell>
                  <TableCell>{p.listingType}</TableCell>
                  <TableCell><Badge variant="secondary">{p.status}</Badge></TableCell>
                  <TableCell>{p.bedrooms} / {p.bathrooms}</TableCell>
                  <TableCell>{p.sizeSqm} m²</TableCell>
                  <TableCell className="text-right font-semibold">{zar(p.listingPrice || p.rentAmount || 0)}</TableCell>
                  <TableCell>
                    <Button asChild variant="ghost" size="sm">
                      <Link to="/dashboard/properties/$id/edit" params={{ id: p.id! }}>
                        <Pencil className="h-3 w-3 mr-1" /> Edit
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

