import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 prose dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: August 2024</p>
        
        <h2>1. Information Collection</h2>
        <p>We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about our properties or services, when participating in activities on the Website, or otherwise contacting us.</p>
        
        <h2>2. Use of Your Information</h2>
        <p>We use the information we collect or receive to communicate with you, to provide you with the services you request, and for internal business purposes.</p>
        
        <h2>3. Data Sharing</h2>
        <p>We do not share, sell, rent, or trade any of your information with third parties for their promotional purposes. Information may be shared with our agents to facilitate property viewings or transactions.</p>
        
        <h2>4. Security</h2>
        <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
