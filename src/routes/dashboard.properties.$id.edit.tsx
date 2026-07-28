import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

import { useAuth } from "@/lib/auth";
import { getProperty, updateProperty } from "@/services/db/properties";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Property } from "@/types/models";

export const Route = createFileRoute("/dashboard/properties/$id/edit")({
  component: EditPropertyPage,
});

function EditPropertyPage() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [property, setProperty] = useState<Property | null>(null);

  const { register, handleSubmit, setValue, watch, reset } = useForm<Partial<Property>>();

  useEffect(() => {
    getProperty(id).then((p) => {
      if (p) {
        setProperty(p);
        // Populate form
        reset({
          title: p.title,
          description: p.description,
          type: p.type,
          listingType: p.listingType,
          status: p.status,
          onShow: p.onShow,
          referenceNumber: p.referenceNumber,
          bedrooms: p.bedrooms,
          bathrooms: p.bathrooms,
          garages: p.garages,
          coveredParking: p.coveredParking,
          openParking: p.openParking,
          sizeSqm: p.sizeSqm,
          erfSizeSqm: p.erfSizeSqm,
          listingPrice: p.listingPrice,
          rentAmount: p.rentAmount,
          energyEfficiencyRating: p.energyEfficiencyRating,
          availableFrom: p.availableFrom,
          location: p.location,
          financials: p.financials,
          media: p.media,
        });
      }
      setLoading(false);
    });
  }, [id, reset]);

  const onSubmit = async (data: Partial<Property>) => {
    if (!property?.id) return;
    setSaving(true);
    try {
      await updateProperty(property.id, data);
      toast.success("Property updated successfully!");
      navigate({ to: "/dashboard/properties" });
    } catch (err: any) {
      toast.error(err.message || "Failed to update property");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 py-20 justify-center text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading property...
      </div>
    );
  }

  if (!property) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold">Property not found</h2>
        <Button asChild className="mt-4" variant="outline">
          <Link to="/dashboard/properties">Back to Properties</Link>
        </Button>
      </div>
    );
  }

  const currentListingType = watch("listingType");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link to="/dashboard/properties">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">Edit Property</h1>
            <p className="text-sm text-muted-foreground">{property.title}</p>
          </div>
        </div>
        <Button onClick={handleSubmit(onSubmit)} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Tabs defaultValue="core" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="core">Core</TabsTrigger>
            <TabsTrigger value="location">Location</TabsTrigger>
            <TabsTrigger value="specs">Specs</TabsTrigger>
            <TabsTrigger value="financials">Financials</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
          </TabsList>

          {/* Core Details */}
          <TabsContent value="core" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" {...register("title")} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" rows={6} {...register("description")} />
              </div>
              <div className="space-y-2">
                <Label>Property Type</Label>
                <Select value={watch("type") || "house"} onValueChange={(v) => setValue("type", v as any)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                    <SelectItem value="land">Vacant Land</SelectItem>
                    <SelectItem value="farm">Farm</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Listing Type</Label>
                <Select value={watch("listingType") || "sale"} onValueChange={(v) => setValue("listingType", v as any)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale">For Sale</SelectItem>
                    <SelectItem value="rental">For Rent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={watch("status") || "available"} onValueChange={(v) => setValue("status", v as any)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="under_offer">Under Offer</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                    <SelectItem value="rented">Rented</SelectItem>
                    <SelectItem value="off_market">Off Market</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="refNum">Reference Number</Label>
                <Input id="refNum" {...register("referenceNumber")} />
              </div>
              {currentListingType === "sale" && (
                <div className="space-y-2">
                  <Label htmlFor="listingPrice">Asking Price (ZAR)</Label>
                  <Input id="listingPrice" type="number" {...register("listingPrice", { valueAsNumber: true })} />
                </div>
              )}
              {currentListingType === "rental" && (
                <div className="space-y-2">
                  <Label htmlFor="rentAmount">Monthly Rent (ZAR)</Label>
                  <Input id="rentAmount" type="number" {...register("rentAmount", { valueAsNumber: true })} />
                </div>
              )}
            </div>
          </TabsContent>

          {/* Location */}
          <TabsContent value="location" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="province">Province</Label>
                <Input id="province" {...register("location.province")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" {...register("location.city")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="suburb">Suburb</Label>
                <Input id="suburb" {...register("location.suburb")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="streetAddress">Street Address</Label>
                <Input id="streetAddress" {...register("location.streetAddress")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="estate">Estate / Complex Name</Label>
                <Input id="estate" {...register("location.unitOrComplexName")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="estateName">Estate Name</Label>
                <Input id="estateName" {...register("location.estateName")} />
              </div>
            </div>
          </TabsContent>

          {/* Specs */}
          <TabsContent value="specs" className="space-y-6">
            <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Input id="bedrooms" type="number" {...register("bedrooms", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Input id="bathrooms" type="number" {...register("bathrooms", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="garages">Garages</Label>
                <Input id="garages" type="number" {...register("garages", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="coveredParking">Covered Parking</Label>
                <Input id="coveredParking" type="number" {...register("coveredParking", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="openParking">Open Parking</Label>
                <Input id="openParking" type="number" {...register("openParking", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sizeSqm">Floor Size (m²)</Label>
                <Input id="sizeSqm" type="number" {...register("sizeSqm", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="erfSizeSqm">Erf Size (m²)</Label>
                <Input id="erfSizeSqm" type="number" {...register("erfSizeSqm", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="energy">Energy Rating</Label>
                <Input id="energy" {...register("energyEfficiencyRating")} placeholder="e.g. A, B, C" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="availableFrom">Available From</Label>
                <Input id="availableFrom" type="date" {...register("availableFrom")} />
              </div>
            </div>
          </TabsContent>

          {/* Financials */}
          <TabsContent value="financials" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="rates">Rates & Taxes (p/m)</Label>
                <Input id="rates" type="number" {...register("financials.ratesAndTaxes", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="levies">Levies (p/m)</Label>
                <Input id="levies" type="number" {...register("financials.levies", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bodyLevies">Body Corporate Levy (p/m)</Label>
                <Input id="bodyLevies" type="number" {...register("financials.bodyCorporateLevy", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deposit">Deposit Amount</Label>
                <Input id="deposit" type="number" {...register("financials.depositAmount", { valueAsNumber: true })} />
              </div>
            </div>
          </TabsContent>

          {/* Media */}
          <TabsContent value="media" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="thumbnailUrl">Thumbnail URL</Label>
                <Input id="thumbnailUrl" {...register("media.thumbnailUrl")} placeholder="https://..." />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Current Photos</Label>
                <div className="grid grid-cols-4 gap-2">
                  {property?.media?.photoUrls?.map((url, i) => (
                    <div key={i} className="aspect-video rounded-lg overflow-hidden bg-muted">
                      <img src={url} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">To manage photos, edit the photo URLs directly or use the full wizard.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="floorPlan">Floor Plan URL</Label>
                <Input id="floorPlan" {...register("media.floorPlanUrl")} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="virtualTour">Virtual Tour URL</Label>
                <Input id="virtualTour" {...register("media.virtualTourUrl")} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="matterport">Matterport URL</Label>
                <Input id="matterport" {...register("media.matterportUrl")} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="youtube">YouTube URL</Label>
                <Input id="youtube" {...register("media.youtubeUrl")} placeholder="https://..." />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
}
