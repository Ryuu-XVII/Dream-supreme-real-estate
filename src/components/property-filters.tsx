import { useMemo, useState, useEffect } from "react";
import { Search, Filter, Bookmark, MapIcon, List, ArrowUpDown, ChevronLeft, ChevronRight, Check, ChevronsUpDown } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { saveSearch } from "@/services/db/saved-searches";
import { PropertyCard } from "@/components/property-card";
import { PropertyCardSkeleton } from "@/components/property-card-skeleton";
import { PropertyMap } from "@/components/property-map";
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import type { Property, ListingType } from "@/types/models";

const ANY = "any";

type SortOption = "newest" | "price_asc" | "price_desc" | "beds_desc";

interface PropertyFiltersProps {
  properties: Property[];
  /** If set, locks the listing type filter to this value and hides the selector */
  defaultListingType?: ListingType;
  /** Section title */
  title?: string;
  /** Whether the properties are currently loading */
  loading?: boolean;
}

export function PropertyFilters({
  properties,
  defaultListingType,
  title = "Featured properties",
  loading = false,
}: PropertyFiltersProps) {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Basic filters
  const [location, setLocation] = useState(ANY);
  const [locationOpen, setLocationOpen] = useState(false);
  const [type, setType] = useState<string>(defaultListingType || ANY);
  const [subType, setSubType] = useState(ANY);
  const [minPrice, setMinPrice] = useState(ANY);
  const [maxPrice, setMaxPrice] = useState(ANY);
  const [beds, setBeds] = useState(ANY);
  const [baths, setBaths] = useState(ANY);
  const [minSize, setMinSize] = useState("");
  const [maxSize, setMaxSize] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Advanced filters
  const [petPolicy, setPetPolicy] = useState(ANY);
  const [needsSecurityEstate, setNeedsSecurityEstate] = useState(false);
  const [needsPool, setNeedsPool] = useState(false);
  const [needsBorehole, setNeedsBorehole] = useState(false);
  const [needsSolar, setNeedsSolar] = useState(false);

  const [isSavingSearch, setIsSavingSearch] = useState(false);

  const locations = useMemo(() => {
    const locs = properties.flatMap((p) => [
      p.location?.city || p.city,
      p.location?.suburb || p.suburb,
    ]);
    return [...new Set(locs.filter((l): l is string => Boolean(l)))].sort();
  }, [properties]);

  const results = useMemo(() => {
    const filtered = properties.filter((p) => {
      const city = p.location?.city || p.city;
      const address = p.location?.streetAddress || p.address || "";
      const suburb = p.location?.suburb || p.suburb || "";

      if (location !== ANY && city !== location && suburb !== location) return false;
      if (type !== ANY && p.listingType !== type) return false;
      if (subType !== ANY && p.type !== subType) return false;
      if (beds !== ANY && p.bedrooms < Number(beds)) return false;
      if (baths !== ANY && p.bathrooms < Number(baths)) return false;
      const price = p.listingPrice || p.rentAmount || 0;
      if (minPrice !== ANY && price < Number(minPrice)) return false;
      if (maxPrice !== ANY && price > Number(maxPrice)) return false;
      const size = p.erfSizeSqm || p.sizeSqm || 0;
      if (minSize && size < Number(minSize)) return false;
      if (maxSize && size > Number(maxSize)) return false;
      if (query && !`${p.title} ${address} ${suburb}`.toLowerCase().includes(query.toLowerCase())) return false;

      // Advanced filters
      if (petPolicy !== ANY && p.features?.petPolicy !== petPolicy) return false;

      const hasFeature = (searchWords: string[], features?: string[]) => {
        if (!features || !features.length) return false;
        const joined = features.join(" ").toLowerCase();
        return searchWords.some((w) => joined.includes(w));
      };

      if (needsSecurityEstate && !hasFeature(["estate", "security estate", "guarded"], p.features?.security)) return false;
      if (needsPool && !hasFeature(["pool", "swimming"], p.features?.exterior)) return false;
      if (needsBorehole && !hasFeature(["borehole"], p.features?.ecoAndUtility)) return false;
      if (needsSolar && !hasFeature(["solar", "inverter", "backup"], p.features?.ecoAndUtility)) return false;

      return true;
    });

    // Sort
    return filtered.sort((a, b) => {
      const priceA = a.listingPrice || a.rentAmount || 0;
      const priceB = b.listingPrice || b.rentAmount || 0;
      switch (sort) {
        case "price_asc":
          return priceA - priceB;
        case "price_desc":
          return priceB - priceA;
        case "beds_desc":
          return (b.bedrooms || 0) - (a.bedrooms || 0);
        case "newest":
        default:
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      }
    });
  }, [location, type, subType, beds, baths, minPrice, maxPrice, minSize, maxSize, query, petPolicy, needsSecurityEstate, needsPool, needsBorehole, needsSolar, sort, properties]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [location, type, subType, beds, baths, minPrice, maxPrice, minSize, maxSize, query, petPolicy, needsSecurityEstate, needsPool, needsBorehole, needsSolar, sort]);

  const totalPages = Math.ceil(results.length / itemsPerPage);
  const paginatedResults = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return results.slice(start, start + itemsPerPage);
  }, [results, currentPage]);

  const handleSaveSearch = async () => {
    if (!user) {
      toast.error("Please sign in to save searches");
      return;
    }
    const searchName = `Search ${location !== ANY ? location : "All"} ${type !== ANY ? type : "Properties"}`;
    try {
      setIsSavingSearch(true);
      await saveSearch(user.uid, {
        name: searchName,
        criteria: {
          ...(type !== ANY && { listingType: type as ListingType }),
          ...(location !== ANY && { suburbs: [location] }),
          ...(maxPrice !== ANY && { maxPrice: Number(maxPrice) }),
          ...(beds !== ANY && { bedrooms: Number(beds) }),
        },
        emailAlerts: true,
      });
      toast.success("Search saved", { description: "We'll notify you when new properties match." });
    } catch {
      toast.error("Failed to save search");
    } finally {
      setIsSavingSearch(false);
    }
  };

  const resetFilters = () => {
    setLocation(ANY);
    setType(defaultListingType || ANY);
    setSubType(ANY);
    setMinPrice(ANY);
    setMaxPrice(ANY);
    setBeds(ANY);
    setBaths(ANY);
    setMinSize("");
    setMaxSize("");
    setQuery("");
    setPetPolicy(ANY);
    setNeedsSecurityEstate(false);
    setNeedsPool(false);
    setNeedsBorehole(false);
    setNeedsSolar(false);
    setSort("newest");
    setCurrentPage(1);
  };

  return (
    <>
      {/* Filter bar */}
      <div className="bg-card text-card-foreground rounded-xl shadow-lg border border-border grid gap-4 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:items-end">
        <div className="space-y-1.5 flex flex-col">
          <Label className="text-xs text-muted-foreground">Location</Label>
          <Popover open={locationOpen} onOpenChange={setLocationOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={locationOpen}
                className="w-full justify-between font-normal bg-background h-10 border-input"
              >
                {location === ANY ? "All locations" : location}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[250px] p-0" align="start">
              <Command>
                <CommandInput placeholder="Search location..." />
                <CommandList>
                  <CommandEmpty>No location found.</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="all locations"
                      onSelect={() => {
                        setLocation(ANY);
                        setLocationOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          location === ANY ? "opacity-100" : "opacity-0"
                        )}
                      />
                      All locations
                    </CommandItem>
                    {locations.map((loc) => (
                      <CommandItem
                        key={loc}
                        value={loc}
                        onSelect={() => {
                          setLocation(loc);
                          setLocationOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            location === loc ? "opacity-100" : "opacity-0"
                          )}
                        />
                        {loc}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        {!defaultListingType && (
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
        )}

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Property Sub-Type</Label>
          <Select value={subType} onValueChange={setSubType}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Any</SelectItem>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="townhouse">Townhouse</SelectItem>
              <SelectItem value="land">Vacant Land</SelectItem>
              <SelectItem value="farm">Farm</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Min price</Label>
          <Select value={minPrice} onValueChange={setMinPrice}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Any price</SelectItem>
              <SelectItem value="5000">From R5 000 p/m</SelectItem>
              <SelectItem value="10000">From R10 000 p/m</SelectItem>
              <SelectItem value="500000">From R500k</SelectItem>
              <SelectItem value="1000000">From R1m</SelectItem>
              <SelectItem value="3000000">From R3m</SelectItem>
              <SelectItem value="5000000">From R5m</SelectItem>
              <SelectItem value="10000000">From R10m</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Min price</Label>
          <Select value={minPrice} onValueChange={setMinPrice}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Any price</SelectItem>
              <SelectItem value="5000">From R5 000 p/m</SelectItem>
              <SelectItem value="10000">From R10 000 p/m</SelectItem>
              <SelectItem value="500000">From R500k</SelectItem>
              <SelectItem value="1000000">From R1m</SelectItem>
              <SelectItem value="3000000">From R3m</SelectItem>
              <SelectItem value="5000000">From R5m</SelectItem>
              <SelectItem value="10000000">From R10m</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Max price</Label>
          <Select value={maxPrice} onValueChange={setMaxPrice}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Any price</SelectItem>
              <SelectItem value="15000">Up to R15 000 p/m</SelectItem>
              <SelectItem value="30000">Up to R30 000 p/m</SelectItem>
              <SelectItem value="50000">Up to R50 000 p/m</SelectItem>
              <SelectItem value="3000000">Up to R3m</SelectItem>
              <SelectItem value="5000000">Up to R5m</SelectItem>
              <SelectItem value="7000000">Up to R7m</SelectItem>
              <SelectItem value="10000000">Up to R10m</SelectItem>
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
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
              <SelectItem value="5">5+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Bathrooms</Label>
          <Select value={baths} onValueChange={setBaths}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ANY}>Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Keyword</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Suburb or street" className="pl-9" />
          </div>
        </div>
      </div>

      {/* Controls row */}
      <div className="mt-4 flex flex-col md:flex-row gap-4 justify-between items-center bg-muted/30 p-4 rounded-xl border border-border">
        <Button variant="outline" size="sm" onClick={() => setShowAdvanced(!showAdvanced)} className="w-full md:w-auto">
          <Filter className="h-4 w-4 mr-2" />
          {showAdvanced ? "Hide Advanced Filters" : "Show Advanced Filters"}
        </Button>

        <div className="flex gap-2">
          <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
            <SelectTrigger className="w-[180px] h-9 text-sm">
              <ArrowUpDown className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="price_asc">Price: Low → High</SelectItem>
              <SelectItem value="price_desc">Price: High → Low</SelectItem>
              <SelectItem value="beds_desc">Most bedrooms</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex bg-muted p-1 rounded-lg">
            <Button variant={viewMode === "list" ? "secondary" : "ghost"} size="sm" onClick={() => setViewMode("list")} className="rounded-md">
              <List className="h-4 w-4 mr-2" /> List
            </Button>
            <Button variant={viewMode === "map" ? "secondary" : "ghost"} size="sm" onClick={() => setViewMode("map")} className="rounded-md">
              <MapIcon className="h-4 w-4 mr-2" /> Map
            </Button>
          </div>
        </div>
      </div>

      {/* Advanced filters */}
      {showAdvanced && (
        <div className="mt-4 bg-card text-card-foreground rounded-xl shadow-lg border border-border p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Pet Policy</Label>
            <Select value={petPolicy} onValueChange={setPetPolicy}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any</SelectItem>
                <SelectItem value="Yes">Pets Allowed</SelectItem>
                <SelectItem value="No">No Pets</SelectItem>
                <SelectItem value="Subject to Approval">Subject to Approval</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Min Size (m²)</Label>
            <Input 
              type="number" 
              placeholder="e.g. 500" 
              value={minSize} 
              onChange={(e) => setMinSize(e.target.value)} 
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Max Size (m²)</Label>
            <Input 
              type="number" 
              placeholder="e.g. 2000" 
              value={maxSize} 
              onChange={(e) => setMaxSize(e.target.value)} 
            />
          </div>

          <div className="space-y-4 pt-4 lg:col-span-4 flex flex-wrap gap-x-8 gap-y-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={needsSecurityEstate} onChange={(e) => setNeedsSecurityEstate(e.target.checked)} className="rounded border-border text-gold focus:ring-gold" />
              <span className="text-sm">Security Estate</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={needsPool} onChange={(e) => setNeedsPool(e.target.checked)} className="rounded border-border text-gold focus:ring-gold" />
              <span className="text-sm">Swimming Pool</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={needsBorehole} onChange={(e) => setNeedsBorehole(e.target.checked)} className="rounded border-border text-gold focus:ring-gold" />
              <span className="text-sm">Borehole</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={needsSolar} onChange={(e) => setNeedsSolar(e.target.checked)} className="rounded border-border text-gold focus:ring-gold" />
              <span className="text-sm">Solar / Inverter</span>
            </label>
          </div>
        </div>
      )}

      {/* Results */}
      <section id="listings" className="py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "listing" : "listings"} matching your search
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSaveSearch} disabled={isSavingSearch}>
              <Bookmark className="h-4 w-4 mr-2" />
              Save Search
            </Button>
            <Button variant="ghost" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        </div>

        {viewMode === "map" ? (
          <div className="mt-8">
            <PropertyMap properties={results} />
          </div>
        ) : (
          <div className="mt-8 space-y-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))
              ) : (
                paginatedResults.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))
              )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                </Button>
                <span className="text-sm text-muted-foreground font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Next <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </div>
        )}

        {!loading && results.length === 0 && (
          <p className="mt-16 text-center text-sm text-muted-foreground">
            No properties match those filters yet — try widening your search.
          </p>
        )}
      </section>
    </>
  );
}
