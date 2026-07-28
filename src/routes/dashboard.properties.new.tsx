import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm, FormProvider, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Building, CheckCircle2, MapPin, Tags, UploadCloud, Plus, Trash2 } from "lucide-react";

import { useAuth } from "@/lib/auth";
import { propertySchema, type PropertyFormData } from "@/types/schemas";
import { createProperty } from "@/services/db/properties";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/dashboard/properties/new")({
  component: NewPropertyWizard,
});

const STEPS = [
  { id: "core", title: "Core Details", icon: Tags },
  { id: "location", title: "Location", icon: MapPin },
  { id: "specs", title: "Specs & Financials", icon: Building },
  { id: "features", title: "Features", icon: CheckCircle2 },
  { id: "media", title: "Media", icon: UploadCloud },
];

function NewPropertyWizard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema) as any,
    defaultValues: {
      title: "",
      description: "",
      type: "house",
      listingType: "sale",
      status: "available",
      onShow: false,
      badges: [],
      location: {
        province: "",
        city: "",
        suburb: "",
        streetAddress: "",
        estateName: "",
        estateFeatures: [],
        nearbyLandmarks: [],
        crimeAndNeighborhoodInsights: "",
        schoolRatings: [],
      },
      features: {
        interior: [],
        kitchen: [],
        exterior: [],
        outdoor: [],
        security: [],
        ecoAndUtility: [],
        parking: [],
        other: [],
        petPolicy: "Subject to Approval",
      },
      financials: {
        ratesAndTaxes: 0,
        levies: 0,
        bodyCorporateLevy: 0,
        depositAmount: 0,
      },
      media: { photoUrls: [] },
      bedrooms: 0,
      bathrooms: 0,
      garages: 0,
      coveredParking: 0,
      openParking: 0,
      agentId: user?.uid || "",
    },
    mode: "onTouched",
  });

  const { register, handleSubmit, watch, setValue, formState: { errors }, trigger, control } = methods;

  const currentListingType = watch("listingType");

  const { fields: schoolFields, append: appendSchool, remove: removeSchool } = useFieldArray({
    control,
    name: "location.schoolRatings"
  });

  const nextStep = async () => {
    // Basic validation fields per step
    let fieldsToValidate: string[] = [];
    if (activeStep === 0) fieldsToValidate = ["title", "description", "type", "listingType", "listingPrice", "rentAmount"];
    else if (activeStep === 1) fieldsToValidate = ["location.province", "location.city", "location.suburb", "location.streetAddress"];
    else if (activeStep === 2) fieldsToValidate = ["bedrooms", "bathrooms", "sizeSqm", "erfSizeSqm"];
    
    const isStepValid = await trigger(fieldsToValidate as any);
    if (!isStepValid) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    if (activeStep < STEPS.length - 1) {
      setActiveStep((s) => s + 1);
    }
  };

  const prevStep = () => {
    if (activeStep > 0) setActiveStep((s) => s - 1);
  };

  const onSubmit = async (data: any) => {
    if (!user || user.role !== "agent") {
      toast.error("Only agents can create listings.");
      return;
    }

    setIsSubmitting(true);
    try {
      await createProperty(data as any);
      toast.success("Listing published successfully!");
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to publish listing.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const StepIcon = STEPS[activeStep].icon;

  const FeatureCheckboxGroup = ({ label, name, options }: { label: string, name: string, options: string[] }) => {
    const current = watch(name as any) || [];
    return (
      <div className="space-y-4 rounded-xl border border-border p-4 bg-background/50">
        <Label className="text-base font-semibold">{label}</Label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {options.map(feat => (
            <label key={feat} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <Checkbox 
                checked={current.includes(feat)}
                onCheckedChange={(checked) => {
                  setValue(name as any, checked ? [...current, feat] : current.filter((f: string) => f !== feat));
                }}
              />
              {feat}
            </label>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">New Property Listing</h1>
          <p className="mt-1 text-muted-foreground">Publish a comprehensive mandate to the Dream Supreme portal.</p>
        </div>
        <Button variant="outline" onClick={() => navigate({ to: "/dashboard" })}>Cancel</Button>
      </div>

      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                  index <= activeStep
                    ? "border-gold bg-gold-soft text-gold"
                    : "border-muted bg-transparent text-muted-foreground"
                }`}
              >
                <step.icon className="h-5 w-5" />
              </div>
              <span className={`text-xs font-semibold uppercase ${index <= activeStep ? "text-gold" : "text-muted-foreground"}`}>
                {step.title}
              </span>
            </div>
          ))}
        </div>
        <div className="relative mt-4 h-1 w-full rounded-full bg-muted">
          <div
            className="absolute left-0 top-0 h-full rounded-full bg-gold transition-all duration-300"
            style={{ width: `${(activeStep / (STEPS.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      <div className="surface-card p-6 md:p-8">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            
            {/* STEP 1: CORE DETAILS */}
            <div className={activeStep === 0 ? "block" : "hidden"}>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground">
                <StepIcon className="h-5 w-5 text-gold" /> {STEPS[0].title}
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Listing Title</Label>
                  <Input {...register("title")} placeholder="e.g. Modern Eco-Villa in Sandton" />
                  {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Reference Number (Optional)</Label>
                  <Input {...register("referenceNumber")} placeholder="e.g. REF-2024-123" />
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea {...register("description")} rows={6} placeholder="Write a compelling description covering lifestyle, design, and location advantages..." />
                </div>

                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <Select onValueChange={(val) => setValue("type", val as any)} defaultValue="house">
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="townhouse">Townhouse</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="land">Vacant Land</SelectItem>
                      <SelectItem value="farm">Farm</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Listing Purpose</Label>
                  <Tabs defaultValue="sale" onValueChange={(val) => setValue("listingType", val as any)}>
                    <TabsList className="w-full grid grid-cols-2">
                      <TabsTrigger value="sale">For Sale</TabsTrigger>
                      <TabsTrigger value="rental">To Rent</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {currentListingType === "sale" ? (
                  <div className="space-y-2">
                    <Label>Asking Price (ZAR)</Label>
                    <Input type="number" {...register("listingPrice", { valueAsNumber: true })} />
                    {errors.listingPrice && <p className="text-xs text-red-500">{errors.listingPrice.message}</p>}
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label>Rent Amount (ZAR / month)</Label>
                      <Input type="number" {...register("rentAmount", { valueAsNumber: true })} />
                      {errors.rentAmount && <p className="text-xs text-red-500">{errors.rentAmount.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label>Available From Date</Label>
                      <Input type="date" {...register("availableFrom")} />
                    </div>
                  </>
                )}

                <div className="space-y-4 md:col-span-2 border-t border-border pt-6">
                  <Label>Property Status & Badges</Label>
                  <div className="flex flex-wrap items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox 
                        onCheckedChange={(checked) => setValue("onShow", checked as boolean)} 
                      />
                      On Show
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox 
                        onCheckedChange={(checked) => {
                          const badges = watch("badges") || [];
                          setValue("badges", checked ? [...badges, "New Listing"] : badges.filter(b => b !== "New Listing"));
                        }} 
                      />
                      New Listing
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <Checkbox 
                        onCheckedChange={(checked) => {
                          const badges = watch("badges") || [];
                          setValue("badges", checked ? [...badges, "Reduced"] : badges.filter(b => b !== "Reduced"));
                        }} 
                      />
                      Reduced Price
                    </label>
                  </div>
                </div>

              </div>
            </div>

            {/* STEP 2: LOCATION & NEIGHBORHOOD */}
            <div className={activeStep === 1 ? "block" : "hidden"}>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground">
                <StepIcon className="h-5 w-5 text-gold" /> {STEPS[1].title}
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Province</Label>
                  <Select onValueChange={(val) => setValue("location.province", val)}>
                    <SelectTrigger><SelectValue placeholder="Select province" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Gauteng">Gauteng</SelectItem>
                      <SelectItem value="Western Cape">Western Cape</SelectItem>
                      <SelectItem value="KwaZulu-Natal">KwaZulu-Natal</SelectItem>
                      <SelectItem value="Eastern Cape">Eastern Cape</SelectItem>
                      <SelectItem value="Free State">Free State</SelectItem>
                      <SelectItem value="Mpumalanga">Mpumalanga</SelectItem>
                      <SelectItem value="Limpopo">Limpopo</SelectItem>
                      <SelectItem value="North West">North West</SelectItem>
                      <SelectItem value="Northern Cape">Northern Cape</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.location?.province && <p className="text-xs text-red-500">{errors.location.province.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input {...register("location.city")} placeholder="e.g. Johannesburg" />
                  {errors.location?.city && <p className="text-xs text-red-500">{errors.location.city.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Suburb</Label>
                  <Input {...register("location.suburb")} placeholder="e.g. Sandton" />
                  {errors.location?.suburb && <p className="text-xs text-red-500">{errors.location.suburb.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Street Address</Label>
                  <Input {...register("location.streetAddress")} placeholder="e.g. 123 Main St" />
                  {errors.location?.streetAddress && <p className="text-xs text-red-500">{errors.location.streetAddress.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Unit / Complex Name (Optional)</Label>
                  <Input {...register("location.unitOrComplexName")} placeholder="e.g. Summerhill Estate, Unit 4" />
                </div>
                
                <div className="space-y-2">
                  <Label>Estate Name (Optional)</Label>
                  <Input {...register("location.estateName")} placeholder="e.g. Waterfall Equestrian Estate" />
                </div>

                <div className="space-y-4 md:col-span-2 border-t border-border pt-6">
                  <Label className="text-lg">Neighborhood & Insights</Label>
                  
                  <div className="space-y-2">
                    <Label>Crime and Neighborhood Insights</Label>
                    <Textarea {...register("location.crimeAndNeighborhoodInsights")} rows={3} placeholder="Describe the safety, community vibe, and neighborhood profile..." />
                  </div>

                  <div className="space-y-4 mt-4 bg-background/50 p-4 border border-border rounded-xl">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-semibold">Nearby Schools & Ratings</Label>
                      <Button type="button" variant="outline" size="sm" onClick={() => appendSchool({ name: "", distance: "", rating: "" })}>
                        <Plus className="mr-2 h-4 w-4" /> Add School
                      </Button>
                    </div>
                    {schoolFields.map((field, index) => (
                      <div key={field.id} className="flex items-center gap-4">
                        <Input {...register(`location.schoolRatings.${index}.name`)} placeholder="School Name" className="flex-1" />
                        <Input {...register(`location.schoolRatings.${index}.distance`)} placeholder="Distance (e.g. 1.2km)" className="w-32" />
                        <Input {...register(`location.schoolRatings.${index}.rating`)} placeholder="Rating (e.g. 8/10)" className="w-32" />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeSchool(index)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>

            {/* STEP 3: SPECS, FINANCIALS & ENERGY */}
            <div className={activeStep === 2 ? "block" : "hidden"}>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground">
                <StepIcon className="h-5 w-5 text-gold" /> {STEPS[2].title}
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>Bedrooms</Label>
                  <Input type="number" {...register("bedrooms", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>Bathrooms</Label>
                  <Input type="number" {...register("bathrooms", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>Garages</Label>
                  <Input type="number" {...register("garages", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>Covered Parking</Label>
                  <Input type="number" {...register("coveredParking", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>Open Parking</Label>
                  <Input type="number" {...register("openParking", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>Energy Efficiency Rating</Label>
                  <Select onValueChange={(val) => setValue("energyEfficiencyRating", val)}>
                    <SelectTrigger><SelectValue placeholder="e.g. A+" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="B">B</SelectItem>
                      <SelectItem value="C">C</SelectItem>
                      <SelectItem value="D">D</SelectItem>
                      <SelectItem value="F">F</SelectItem>
                      <SelectItem value="Unrated">Unrated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-8 grid gap-6 border-t border-border pt-8 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Floor Size (m²)</Label>
                  <Input type="number" {...register("sizeSqm", { valueAsNumber: true })} />
                  {errors.sizeSqm && <p className="text-xs text-red-500">{errors.sizeSqm.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label>Erf / Land Size (m²)</Label>
                  <Input type="number" {...register("erfSizeSqm", { valueAsNumber: true })} />
                </div>
              </div>

              <div className="mt-8 grid gap-6 border-t border-border pt-8 md:grid-cols-4">
                <div className="space-y-2">
                  <Label>Rates & Taxes</Label>
                  <Input type="number" {...register("financials.ratesAndTaxes", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>Levies</Label>
                  <Input type="number" {...register("financials.levies", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <Label>Body Corporate</Label>
                  <Input type="number" {...register("financials.bodyCorporateLevy", { valueAsNumber: true })} />
                </div>
                {currentListingType === "rental" && (
                  <div className="space-y-2">
                    <Label>Deposit Required</Label>
                    <Input type="number" {...register("financials.depositAmount", { valueAsNumber: true })} />
                  </div>
                )}
              </div>
            </div>

            {/* STEP 4: FEATURES */}
            <div className={activeStep === 3 ? "block" : "hidden"}>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground">
                <StepIcon className="h-5 w-5 text-gold" /> {STEPS[3].title}
              </h2>
              
              <div className="grid gap-6 md:grid-cols-2">
                <FeatureCheckboxGroup 
                  label="Interior Features" 
                  name="features.interior" 
                  options={["Built-in cupboards", "Air conditioning", "Fireplace", "Study", "Pantry", "Scullery", "Laundry", "Guest toilet", "Walk-in closet", "Home office", "Underfloor Heating"]}
                />
                
                <FeatureCheckboxGroup 
                  label="Kitchen" 
                  name="features.kitchen" 
                  options={["Gas stove", "Electric stove", "Island", "Breakfast nook", "Granite countertops"]}
                />

                <FeatureCheckboxGroup 
                  label="Outdoor & Leisure" 
                  name="features.outdoor" 
                  options={["Garden", "Pool", "Braai area", "Patio", "Balcony", "Courtyard", "Deck"]}
                />

                <FeatureCheckboxGroup 
                  label="Security" 
                  name="features.security" 
                  options={["Alarm", "CCTV", "Electric fencing", "Security gates", "Guard house", "Access control", "Security estate", "24/7 Guard"]}
                />

                <FeatureCheckboxGroup 
                  label="Eco & Utilities" 
                  name="features.ecoAndUtility" 
                  options={["Fibre internet", "Solar panels", "Solar geyser", "Inverter", "Generator", "Water tank", "Borehole"]}
                />

                <FeatureCheckboxGroup 
                  label="Other" 
                  name="features.other" 
                  options={["Furnished", "Flatlet", "Staff quarters", "Domestic accommodation"]}
                />

                <div className="space-y-4 rounded-xl border border-border p-4 bg-background/50 md:col-span-2">
                  <Label className="text-base font-semibold">Pet Policy</Label>
                  <Select onValueChange={(val) => setValue("features.petPolicy", val as any)} defaultValue="Subject to Approval">
                    <SelectTrigger className="max-w-xs"><SelectValue placeholder="Select Policy" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Yes">Pets Allowed (Yes)</SelectItem>
                      <SelectItem value="No">No Pets Allowed</SelectItem>
                      <SelectItem value="Subject to Approval">Subject to Approval</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* STEP 5: MEDIA */}
            <div className={activeStep === 4 ? "block" : "hidden"}>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground">
                <StepIcon className="h-5 w-5 text-gold" /> {STEPS[4].title}
              </h2>
              
              <div className="grid gap-6">
                <div className="space-y-2">
                  <Label>Primary Photo URL (Thumbnail)</Label>
                  <Input {...register("media.thumbnailUrl")} placeholder="https://..." />
                  {errors.media?.thumbnailUrl && <p className="text-xs text-red-500">{errors.media.thumbnailUrl.message}</p>}
                </div>
                
                <div className="grid md:grid-cols-2 gap-6 border-t border-border pt-6">
                  <div className="space-y-2">
                    <Label>YouTube Video URL</Label>
                    <Input {...register("media.youtubeUrl")} placeholder="https://youtube.com/watch?v=..." />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Matterport / Virtual Tour URL</Label>
                    <Input {...register("media.virtualTourUrl")} placeholder="https://my.matterport.com/show/?m=..." />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Floor Plan Image URL</Label>
                    <Input {...register("media.floorPlanUrl")} placeholder="https://..." />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/20 px-6 py-10">
                  <div className="text-center">
                    <UploadCloud className="mx-auto h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm font-medium text-foreground">Photo Gallery Upload</p>
                    <p className="text-xs text-muted-foreground">Firebase Storage integration coming soon. For now, add URLs above.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* NAVIGATION CONTROLS */}
            <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
              <Button type="button" variant="outline" onClick={prevStep} disabled={activeStep === 0 || isSubmitting}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              
              {activeStep < STEPS.length - 1 ? (
                <Button type="button" onClick={nextStep}>
                  Next Step <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting} className="bg-gold text-white hover:bg-gold-soft hover:text-gold">
                  {isSubmitting ? "Publishing..." : "Publish Mandate"} <CheckCircle2 className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>

          </form>
        </FormProvider>
      </div>
    </div>
  );
}
