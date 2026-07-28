import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { ImagePlus, LayoutGrid, Plus, Rows3, Bed, Bath, Square } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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

export const Route = createFileRoute("/dashboard/properties")({
  component: PropertiesPage,
});

const STATUSES: PropertyStatus[] = ["available", "under_offer", "rented", "sold", "off_market"];

function PropertiesPage() {
  const { user } = useAuth();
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
          <AddPropertyDialog />
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((p) => (
            <article key={p.id} className="surface-card overflow-hidden">
              <div className="relative aspect-16/10 w-full overflow-hidden">
                <img
                  src={p.photoUrls?.[0] || "/placeholder.svg"}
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

function AddPropertyDialog() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="h-4 w-4" /> Add property
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add property</DialogTitle>
          <DialogDescription>Capture the listing details and upload photos.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="p-address">Address</Label>
            <Input id="p-address" placeholder="12 Maude Street, Sandton Central" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select defaultValue="Sale">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sale">Sale</SelectItem>
                  <SelectItem value="Rental">Rental</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-price">Price / Rent (ZAR)</Label>
              <Input id="p-price" type="number" placeholder="0" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-beds">Beds</Label>
              <Input id="p-beds" type="number" placeholder="3" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-baths">Baths</Label>
              <Input id="p-baths" type="number" placeholder="2" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-sqm">Size (m²)</Label>
              <Input id="p-sqm" type="number" placeholder="180" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Photos</Label>
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-secondary/50 px-4 py-8 text-center text-sm text-muted-foreground transition-colors hover:border-gold">
              <ImagePlus className="h-6 w-6 text-gold" />
              Drag photos here or click to browse
              <input type="file" multiple accept="image/*" className="hidden" />
            </label>
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={() => {
              setOpen(false);
              toast.success("Property saved", { description: "Mock listing added for this demo." });
            }}
          >
            Save property
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
