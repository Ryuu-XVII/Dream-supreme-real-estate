import { useEffect, useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, Bath, BedDouble, Check, MapPin, Ruler } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getProperty } from "@/services/db/properties";
import type { Property } from "@/types/models";
import { zar } from "@/lib/format";

export const Route = createFileRoute("/properties/$id")({
  component: PropertyDetail,
});

function PropertyDetail() {
  const { id } = Route.useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [active, setActive] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProperty(id).then((p) => {
      setProperty(p);
      setLoading(false);
    }).catch((e) => {
      console.error(e);
      setLoading(false);
    });
  }, [id]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Enquiry sent", {
      description: `Thanks ${form.name || "there"} — Jane Agent will call you back shortly.`,
    });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">Loading property...</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">Property not found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" /> Back to listings
          </Link>
        </Button>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {property.media?.photoUrls?.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              <img 
                src={property.media.photoUrls[0]} 
                alt="Main" 
                className="w-full h-96 object-cover rounded-2xl" 
              />
              <div className="grid grid-cols-2 gap-4">
                {property.media.photoUrls.slice(1, 5).map((url: string, i: number) => (
                  <img 
                    key={i} 
                    src={url} 
                    alt={`Gallery ${i}`} 
                    className="w-full h-44 object-cover rounded-2xl" 
                  />
                ))}
              </div>
            </div>
            ) : null}
          </div>
        </section>

        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-primary text-primary-foreground capitalize">
                  {property.listingType === "sale" ? "For Sale" : "To Let"}
                </Badge>
                {property.status !== "available" && (
                  <Badge variant="secondary" className="capitalize">{property.status.replace("_", " ")}</Badge>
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
                  { icon: Ruler, label: "Floor/Erf area", value: `${property.sizeSqm || property.erfSizeSqm || 0} m²` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="surface-card p-4">
                    <Icon className="h-5 w-5 text-gold" />
                    <p className="mt-2 text-lg font-bold text-foreground">{value}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>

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
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <form onSubmit={submit} className="surface-card space-y-4 p-6">
              <div>
                <h2 className="text-lg font-bold text-foreground">Inquire About This Property</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Jane Agent typically replies within an hour.
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.co.za"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+27 82 000 0000"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={`I'd like to arrange a viewing of ${property.suburb}...`}
                />
              </div>
              <Button type="submit" className="w-full">
                Send enquiry
              </Button>
            </form>
          </aside>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
