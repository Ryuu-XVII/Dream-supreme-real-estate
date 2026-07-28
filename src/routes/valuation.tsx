import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Calculator, MapPin, Home, ArrowRight, Building, Maximize, User } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export const Route = createFileRoute("/valuation")({
  component: ValuationPage,
});

function ValuationPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      setLoading(true);
      // Save valuation request to Firestore
      await addDoc(collection(db, "valuations"), {
        ...data,
        status: "new",
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      toast.success("Valuation request submitted!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1 pb-20">
        {/* Hero Section */}
        <div className="relative bg-black pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80"
              alt="Luxury home"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
          <div className="relative max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
              What is your property worth?
            </h1>
            <p className="text-lg text-gray-300">
              Get an expert, data-driven estimate of your home's current market value from our top agents.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
          <div className="bg-card text-card-foreground shadow-2xl rounded-2xl border border-border p-8 sm:p-10">
            {success ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <Calculator className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Request Received</h2>
                <p className="text-muted-foreground mb-8">
                  One of our area specialists will review your property details and contact you shortly with a comprehensive valuation report.
                </p>
                <Button onClick={() => setSuccess(false)}>Request Another Valuation</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Property Details
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address</Label>
                      <Input id="address" name="address" required placeholder="e.g. 123 Main St" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="suburb">Suburb</Label>
                      <Input id="suburb" name="suburb" required placeholder="e.g. Sandton" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="type">Property Type</Label>
                      <Select name="type" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="house">House</SelectItem>
                          <SelectItem value="apartment">Apartment / Flat</SelectItem>
                          <SelectItem value="townhouse">Townhouse</SelectItem>
                          <SelectItem value="land">Vacant Land</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bedrooms">Bedrooms</Label>
                      <Input id="bedrooms" name="bedrooms" type="number" min="0" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bathrooms">Bathrooms</Label>
                      <Input id="bathrooms" name="bathrooms" type="number" min="0" step="0.5" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="size">Floor Size (m²)</Label>
                      <Input id="size" name="size" type="number" min="0" placeholder="Optional" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Your Contact Info
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" name="name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" type="tel" required />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" name="email" type="email" required />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full text-lg h-12" disabled={loading}>
                  {loading ? "Submitting..." : "Get My Property Valuation"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-primary/10">
                <Building className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg">Market Accuracy</h4>
              <p className="text-muted-foreground text-sm">We use live CMA (Comparative Market Analysis) data to ensure your valuation is hyper-accurate.</p>
            </div>
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-primary/10">
                <Home className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg">No Obligations</h4>
              <p className="text-muted-foreground text-sm">Our valuations are completely free and come with zero obligation to list with us.</p>
            </div>
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-primary/10">
                <Maximize className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg">Expert Advice</h4>
              <p className="text-muted-foreground text-sm">Get tailored advice on how to increase your property's value before selling.</p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
