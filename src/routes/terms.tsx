import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 prose dark:prose-invert">
        <h1>Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: August 2024</p>
        
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing and using the Dream Supreme Properties website, you agree to comply with and be bound by these Terms of Service.</p>
        
        <h2>2. Property Listings</h2>
        <p>While we make every effort to ensure the accuracy of our property listings, all information provided is deemed reliable but is not guaranteed and should be independently verified.</p>
        
        <h2>3. Intellectual Property</h2>
        <p>All content on this website, including text, graphics, logos, images, and software, is the property of Dream Supreme Properties and is protected by South African and international copyright laws.</p>
        
        <h2>4. Limitation of Liability</h2>
        <p>Dream Supreme Properties shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your access to, or use of, the website.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
