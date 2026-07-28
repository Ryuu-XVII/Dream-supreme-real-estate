import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-6">Contact Us</h1>
        <p className="text-xl text-muted-foreground mb-16">
          Whether you're looking to buy, sell, or rent, our team of experts is ready to assist you with your luxury property needs.
        </p>

        <div className="grid gap-8 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-6 text-center">
              <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Call Us</h3>
              <p className="text-sm text-muted-foreground">+27 11 883 4400</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Mail className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Email Us</h3>
              <p className="text-sm text-muted-foreground">hello@dreamsupreme.co.za</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Head Office</h3>
              <p className="text-sm text-muted-foreground">Sandton, Johannesburg</p>
            </CardContent>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
