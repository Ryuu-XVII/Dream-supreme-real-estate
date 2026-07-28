import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, Bath, BedDouble, Check, MapPin, Ruler, Heart, Share2, FileText, Compass, TrendingUp, Users, School, Star, Phone, Mail, User, MessageCircle } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { ImageGallery } from "@/components/image-gallery";
import { PropertyCard } from "@/components/property-card";
import { PropertyCardSkeleton } from "@/components/property-card-skeleton";
import { BondCalculator } from "@/components/bond-calculator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getProperty, listProperties } from "@/services/db/properties";
import { createEnquiry } from "@/services/db/enquiries";
import { toggleSavedProperty, getUser } from "@/services/db/users";
import { useAuth } from "@/lib/auth";
import { useSuburbInsights } from "@/hooks/use-suburb-insights";
import type { Property, UserProfile } from "@/types/models";
import { zar } from "@/lib/format";

export const Route = createFileRoute("/properties/$id")({
  component: PropertyDetails,
});

function getInitials(name?: string | null) {
  if (!name) return "?";
  return name.split(" ").filter(Boolean).slice(0, 2).map(p => p[0]?.toUpperCase()).join("");
}

function PropertyDetails() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [agent, setAgent] = useState<UserProfile | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [similarProperties, setSimilarProperties] = useState<Property[]>([]);
  const [similarLoading, setSimilarLoading] = useState(true);
  
  const suburbName = property?.location?.suburb || property?.suburb || "";
  const { data: insights, loading: insightsLoading } = useSuburbInsights(suburbName);

  useEffect(() => {
    getProperty(id).then(async (p) => {
      setProperty(p);
      setLoading(false);
      
      // Save to recently viewed
      if (p && p.id) {
        try {
          const recent = JSON.parse(localStorage.getItem("recentProperties") || "[]");
          const updated = [p.id, ...recent.filter((pid: string) => pid !== p.id)].slice(0, 10);
          localStorage.setItem("recentProperties", JSON.stringify(updated));
        } catch (e) {
          console.error("Failed to save recent property", e);
        }
      }

      if (user && p && user.savedProperties?.includes(p.id!)) {
        setIsSaved(true);
      }
      // Fetch agent info
      if (p?.agentId) {
        try {
          const agentData = await getUser(p.agentId);
          setAgent(agentData);
        } catch (e) {
          console.error("Failed to load agent", e);
        }
      }
      // Fetch similar properties
      if (p) {
        try {
          const allProps = await listProperties(p.status);
          const similar = allProps
            .filter((x) => x.id !== p.id && x.listingType === p.listingType && (x.location?.suburb === p.location?.suburb || x.suburb === p.suburb))
            .slice(0, 3);
          setSimilarProperties(similar);
        } catch (e) {
          console.error("Failed to load similar properties", e);
        } finally {
          setSimilarLoading(false);
        }
      } else {
        setSimilarLoading(false);
      }
    }).catch((e) => {
      console.error(e);
      setLoading(false);
    });
  }, [id, user]);

  const handleToggleSave = async () => {
    if (!user || !property?.id) {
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

  const handleShare = async () => {
    if (!property) return;
    const url = window.location.href;
    const title = property.title;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: `Check out this property: ${title}`, url });
      } catch (err) { console.error("Share failed:", err); }
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property?.id || !property?.agentId) {
      toast.error("Cannot submit enquiry right now.");
      return;
    }
    
    setIsSubmitting(true);
    try {
      await createEnquiry({
        propertyId: property.id,
        propertyTitle: property.title,
        agentId: property.agentId,
        userName: form.name,
        userEmail: form.email,
        userPhone: form.phone,
        message: form.message,
      });
      toast.success("Enquiry sent", {
        description: `Thanks ${form.name || "there"} — ${agent?.name || "the agent"} will call you back shortly.`,
      });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      toast.error("Failed to send enquiry, please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background"><SiteHeader /><div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">Loading...</div></div>;
  }

  if (!property) {
    return <div className="min-h-screen bg-background"><SiteHeader /><div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">Property not found.</div></div>;
  }

  const agentName = agent ? `${agent.name || ""} ${agent.surname || ""}`.trim() : "the agent";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <div className="flex-1 mx-auto max-w-7xl px-4 py-8 sm:px-6 w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground print:hidden">
            <Link to="/" className="hover:text-foreground transition-colors flex items-center">
              <ArrowLeft className="h-4 w-4 mr-1" /> Home
            </Link>
            <span>/</span>
            {property.location?.city && (
              <>
                <Link to="/" className="hover:text-foreground transition-colors">
                  {property.location.city}
                </Link>
                <span>/</span>
              </>
            )}
            {property.location?.suburb && (
              <>
                <Link to="/" className="hover:text-foreground transition-colors">
                  {property.location.suburb}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-foreground truncate max-w-[200px] sm:max-w-[300px]">{property.title}</span>
          </div>
          <div className="flex gap-2 print:hidden">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <FileText className="h-4 w-4 mr-2" /> Print
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" /> Share
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleToggleSave}
              disabled={saving}
              className={isSaved ? "text-red-500 border-red-200 bg-red-50 hover:bg-red-100" : ""}
            >
              <Heart className={`h-4 w-4 mr-2 ${isSaved ? "fill-current" : ""}`} />
              {isSaved ? "Saved" : "Save"}
            </Button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-12">
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="photos">Photos</TabsTrigger>
              <TabsTrigger value="floorplans" disabled={!property.media?.floorPlanUrl}>Floor Plans</TabsTrigger>
              <TabsTrigger value="virtual" disabled={!property.media?.virtualTourUrl && !property.media?.matterportUrl}>Virtual Tour</TabsTrigger>
              {property.media?.youtubeUrl && <TabsTrigger value="video">Video</TabsTrigger>}
            </TabsList>
            <TabsContent value="photos" className="mt-0">
              <ImageGallery images={property.media?.photoUrls || []} alt={property.title} />
            </TabsContent>
            <TabsContent value="floorplans" className="mt-0">
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-muted flex items-center justify-center">
                {property.media?.floorPlanUrl ? (
                  <img src={property.media.floorPlanUrl} className="max-h-full object-contain" />
                ) : (
                  <div className="text-muted-foreground flex flex-col items-center">
                    <FileText className="h-12 w-12 mb-2 opacity-20" />
                    <p>No floor plan available</p>
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="virtual" className="mt-0">
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-muted flex items-center justify-center">
                {property.media?.virtualTourUrl || property.media?.matterportUrl ? (
                  <iframe src={property.media?.virtualTourUrl || property.media?.matterportUrl} className="w-full h-full border-0" allowFullScreen />
                ) : (
                  <div className="text-muted-foreground flex flex-col items-center">
                    <Compass className="h-12 w-12 mb-2 opacity-20" />
                    <p>No virtual tour available</p>
                  </div>
                )}
              </div>
            </TabsContent>
            {property.media?.youtubeUrl && (
              <TabsContent value="video" className="mt-0">
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-muted">
                  <iframe src={property.media.youtubeUrl} className="w-full h-full border-0" allowFullScreen />
                </div>
              </TabsContent>
            )}
          </Tabs>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-primary text-primary-foreground capitalize">
                {property.listingType === "sale" ? "For Sale" : "To Let"}
              </Badge>
              {property.status !== "available" && (
                <Badge variant="secondary" className="capitalize">{property.status.replace("_", " ")}</Badge>
              )}
              {property.onShow && (
                <Badge variant="outline" className="border-gold text-gold">On Show</Badge>
              )}
              {property.referenceNumber && (
                <span className="text-xs text-muted-foreground ml-auto">Ref: {property.referenceNumber}</span>
              )}
            </div>
            <h1 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">{property.title}</h1>
            <p className="mt-2 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> {property.location?.streetAddress || property.address}, {property.location?.city || property.city}
            </p>
            <p className="mt-4 text-3xl font-bold text-foreground">
              {zar(property.listingPrice || property.rentAmount || 0)}
              {property.listingType === "rental" && <span className="text-lg font-medium text-muted-foreground"> /month</span>}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { icon: BedDouble, label: "Bedrooms", value: property.bedrooms },
                { icon: Bath, label: "Bathrooms", value: property.bathrooms },
                { icon: Ruler, label: "Floor area", value: `${property.sizeSqm || 0} m²` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="surface-card p-4 rounded-2xl border border-border">
                  <Icon className="h-5 w-5 text-gold" />
                  <p className="mt-2 text-lg font-bold text-foreground">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>

            {/* Additional specs */}
            {(property.erfSizeSqm || property.garages || property.financials?.ratesAndTaxes || property.financials?.levies) && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {property.erfSizeSqm && property.erfSizeSqm > 0 && (
                  <div className="surface-card p-3 rounded-xl border border-border text-center">
                    <p className="text-sm font-bold text-foreground">{property.erfSizeSqm} m²</p>
                    <p className="text-xs text-muted-foreground">Erf size</p>
                  </div>
                )}
                {property.garages > 0 && (
                  <div className="surface-card p-3 rounded-xl border border-border text-center">
                    <p className="text-sm font-bold text-foreground">{property.garages}</p>
                    <p className="text-xs text-muted-foreground">Garages</p>
                  </div>
                )}
                {property.financials?.ratesAndTaxes && property.financials.ratesAndTaxes > 0 && (
                  <div className="surface-card p-3 rounded-xl border border-border text-center">
                    <p className="text-sm font-bold text-foreground">{zar(property.financials.ratesAndTaxes)}</p>
                    <p className="text-xs text-muted-foreground">Rates & Taxes</p>
                  </div>
                )}
                {property.financials?.levies && property.financials.levies > 0 && (
                  <div className="surface-card p-3 rounded-xl border border-border text-center">
                    <p className="text-sm font-bold text-foreground">{zar(property.financials.levies)}</p>
                    <p className="text-xs text-muted-foreground">Levies</p>
                  </div>
                )}
              </div>
            )}

            {property.availableFrom && (
              <p className="mt-4 text-sm text-muted-foreground">
                Available from: <span className="font-medium text-foreground">{new Date(property.availableFrom).toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" })}</span>
              </p>
            )}

            {property.energyEfficiencyRating && (
              <p className="mt-2 text-sm text-muted-foreground">
                Energy rating: <span className="font-medium text-foreground">{property.energyEfficiencyRating}</span>
              </p>
            )}

            <h2 className="mt-10 text-xl font-bold text-foreground">About this property</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{property.description}</p>

            <h2 className="mt-10 text-xl font-bold text-foreground">Amenities & Features</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ...(property.features?.interior || []),
                ...(property.features?.exterior || []),
                ...(property.features?.security || []),
                ...(property.features?.ecoAndUtility || []),
                ...(property.amenities || [])
              ].map((a: string) => (
                <li key={a} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-soft">
                    <Check className="h-3 w-3 text-gold" />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
            
            <div className="mt-12 space-y-8">
              <div className="surface-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">Calculate Bond</h3>
                <BondCalculator propertyPrice={property.listingPrice || property.rentAmount || 0} />
              </div>

              {/* Suburb Insights */}
              <div className="surface-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-gold" />
                  {suburbName} Insights
                </h3>
                
                {insightsLoading ? (
                  <div className="animate-pulse space-y-4">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                  </div>
                ) : insights ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Average Price</p>
                        <p className="font-bold text-foreground text-lg">{zar(insights.averagePrice)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">5 Year Growth</p>
                        <p className="font-bold text-green-500 text-lg">+{insights.priceGrowth5Yr.toFixed(1)}%</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                        <Users className="h-4 w-4" /> Demographics
                      </p>
                      <div className="space-y-3">
                        <div className="flex flex-col gap-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Families</span>
                            <span className="font-medium">{insights.demographics.families}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-1.5">
                            <div className="bg-gold h-1.5 rounded-full" style={{ width: `${insights.demographics.families}%` }}></div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Professionals</span>
                            <span className="font-medium">{insights.demographics.youngProfessionals}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-1.5">
                            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${insights.demographics.youngProfessionals}%` }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                        <School className="h-4 w-4" /> Nearby Schools
                      </p>
                      <ul className="space-y-2">
                        {insights.nearbySchools.map((school, i) => (
                          <li key={i} className="text-sm flex justify-between items-center bg-muted/30 p-2 rounded-lg border border-border">
                            <span className="font-medium text-foreground">{school.name}</span>
                            <div className="flex gap-4 text-muted-foreground">
                              <span>{school.distance}</span>
                              <span className="flex items-center text-gold"><Star className="h-3 w-3 mr-1 fill-current" />{school.rating}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No insights available for this area.</p>
                )}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit space-y-6 print:hidden">
            {/* Agent Card */}
            {agent && (
              <div className="surface-card rounded-2xl border border-border p-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14">
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                      {getInitials(`${agent.name} ${agent.surname}`)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="font-bold text-foreground">{agent.name} {agent.surname}</p>
                    <p className="text-xs text-muted-foreground">Dream Supreme Properties</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {agent.phone && (
                    <div className="flex gap-2">
                      <a href={`tel:${agent.phone}`} className="flex-1 flex items-center justify-center gap-2 text-sm bg-primary/10 hover:bg-primary/20 text-primary px-3 py-2 rounded-lg font-medium transition-colors">
                        <Phone className="h-4 w-4" /> Call
                      </a>
                      <a href={`https://wa.me/${agent.phone.replace(/\D/g, '')}?text=Hi ${agent.name}, I'm interested in your property on Dream Supreme: ${property?.title}`} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 text-sm bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] px-3 py-2 rounded-lg font-medium transition-colors">
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                      </a>
                    </div>
                  )}
                  <a href={`mailto:${agent.email}`} className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors py-2">
                    <Mail className="h-4 w-4" /> {agent.email}
                  </a>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full mt-2">
                  <Link to="/agents/$id" params={{ id: agent.id! }}>View Full Profile</Link>
                </Button>
              </div>
            )}

            {/* Enquiry Form */}
            <form onSubmit={submit} className="surface-card space-y-4 p-6 rounded-2xl border border-border">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  {agent ? `Contact ${agent.name}` : "Inquire About This Property"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {agent ? `${agent.name} typically replies within an hour.` : "The agent typically replies within an hour."}
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.co.za" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+27 82 000 0000" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={`I'd like to arrange a viewing of this property in ${suburbName}...`} />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send enquiry"}
              </Button>
            </form>
          </aside>
        </div>

        {/* Similar Properties */}
        {(similarLoading || similarProperties.length > 0) && (
          <div className="mt-16 pt-16 border-t border-border print:hidden">
            <h2 className="text-2xl font-bold text-foreground mb-8">Similar Properties</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))
              ) : (
                similarProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))
              )}
            </div>
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
