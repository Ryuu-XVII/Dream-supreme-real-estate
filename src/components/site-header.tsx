import { Link } from "@tanstack/react-router";
import { Building2, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-5 w-5 text-gold" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-foreground">
              Dream Supreme
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Properties
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <Link to="/" hash="listings" className="transition-colors hover:text-foreground">
            Listings
          </Link>
          <Link to="/" hash="why-us" className="transition-colors hover:text-foreground">
            Why us
          </Link>
          <Link to="/" hash="contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>
        <Button asChild size="sm" variant="secondary">
          <Link to="/dashboard/deals">
            <LayoutDashboard className="h-4 w-4" />
            Agent workspace
          </Link>
        </Button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">Dream Supreme Properties</p>
          <p className="mt-2 max-w-xs text-sm text-primary-foreground/70">
            Curated luxury sales and rentals across Gauteng, the Western Cape and the KZN North Coast.
          </p>
        </div>
        <div className="text-sm text-primary-foreground/80">
          <p className="font-semibold text-gold">Offices</p>
          <p className="mt-2">Sandton · Cape Town · Ballito</p>
        </div>
        <div className="text-sm text-primary-foreground/80">
          <p className="font-semibold text-gold">Get in touch</p>
          <p className="mt-2">hello@dreamsupreme.co.za</p>
          <p>+27 11 883 4400</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Dream Supreme Properties. All rights reserved.
      </div>
    </footer>
  );
}
