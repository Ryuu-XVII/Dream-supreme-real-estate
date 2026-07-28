import { useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, Bath, BedDouble, Check, MapPin, Ruler } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PROPERTIES } from "@/data/mock";
import { zar } from "@/lib/format";

export const Route = createFileRoute("/properties/$id")({
  loader: ({ params }) => {
    const property = PROPERTIES.find((p) => p.id === params.id);
    if (!property) throw notFound();
    return { property };
  },
  head: ({ loaderData, params }) => {
    const property = loaderData?.property;
    const title = property
      ? `${property.title} | Dream Supreme Properties`
      : "Property | Dream Supreme Properties";
    const description = property
      ? `${property.beds} bed, ${property.baths} bath, ${property.sqm}m² in ${property.suburb}, ${property.city} — ${zar(property.price)}${property.listingType === "Rental" ? " per month" : ""}.`
      : "Premium South African property listing.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/properties/${params.id}` },
      ],
      links: [{ rel: "canonical", href: `/properties/${params.id}` }],
      scripts: property
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Residence",
                name: property.title,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: property.address,
                  addressLocality: property.city,
                  addressCountry: "ZA",
                },
                numberOfBedrooms: property.beds,
                floorSize: { "@type": "QuantitativeValue", value: property.sqm, unitCode: "MTK" },
              }),
            },
          ]
        : [],
    };
  },
  component: PropertyDetail,
});

function PropertyDetail() {
  const { property } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Enquiry sent", {
      description: `Thanks ${form.name || "there"} — Jane Agent will call you back shortly.`,
    });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" /> Back to listings
          </Link>
        </Button>

        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <div className="overflow-hidden rounded-xl border border-border">
              <img
                src={property.gallery[active]}
                alt={property.title}
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {property.gallery.map((img: string, i: number) => (
                <button
                  key={img}
                  onClick={() => setActive(i)}
                  className={`overflow-hidden rounded-lg border-2 transition-colors ${
                    i === active ? "border-gold" : "border-transparent"
                  }`}
                  aria-label={`View photo ${i + 1}`}
                >
                  <img
                    src={img}
                    alt={`${property.title} photo ${i + 1}`}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-primary text-primary-foreground">
                  {property.listingType === "Sale" ? "For Sale" : "To Let"}
                </Badge>
                <Badge variant="secondary">{property.status}</Badge>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold text-foreground">{property.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-gold" /> {property.address}, {property.city}
              </p>
              <p className="mt-4 text-3xl font-bold text-foreground">
                {zar(property.price)}
                {property.listingType === "Rental" && (
                  <span className="text-base font-medium text-muted-foreground"> /month</span>
                )}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  { icon: BedDouble, label: "Bedrooms", value: property.beds },
                  { icon: Bath, label: "Bathrooms", value: property.baths },
                  { icon: Ruler, label: "Floor area", value: `${property.sqm} m²` },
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

              <h2 className="mt-10 text-xl font-bold text-foreground">Amenities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {property.amenities.map((a: string) => (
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
