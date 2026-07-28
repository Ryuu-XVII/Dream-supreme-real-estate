import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Building2, Heart, Menu, Home, DollarSign, Calculator, Users } from "lucide-react";
import { ProfileMenu } from "@/components/profile-menu";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { to: "/buy", label: "Buy", icon: Home },
  { to: "/rent", label: "Rent", icon: DollarSign },
  { to: "/calculators", label: "Calculators", icon: Calculator },
  { to: "/valuation", label: "Valuation", icon: Building2 },
  { to: "/agents", label: "Find an Agent", icon: Users },
] as const;

export function SiteHeader() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur print:hidden">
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

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          {NAV_LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          {user && (
            <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-full">
              <Link to="/profile">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Wishlist</span>
              </Link>
            </Button>
          )}
          <ProfileMenu />

          {/* Mobile hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile nav sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-72 p-0">
          <SheetHeader className="border-b border-border px-6 py-5">
            <SheetTitle className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Building2 className="h-4 w-4 text-gold" />
              </span>
              Dream Supreme
            </SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map(({ to, label, icon: Icon }) => (
              <SheetClose asChild key={to}>
                <Link
                  to={to}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-foreground transition-colors"
                >
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  {label}
                </Link>
              </SheetClose>
            ))}

            {user && (
              <SheetClose asChild>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-foreground transition-colors"
                >
                  <Heart className="h-4 w-4 text-muted-foreground" />
                  My Wishlist
                </Link>
              </SheetClose>
            )}
          </nav>

          <div className="mt-auto border-t border-border px-6 py-4">
            {user ? (
              <SheetClose asChild>
                <Link
                  to="/profile"
                  className="block text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  My Account
                </Link>
              </SheetClose>
            ) : (
              <div className="flex flex-col gap-2">
                <SheetClose asChild>
                  <Button asChild size="sm" className="w-full">
                    <Link to="/register">Register</Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link to="/login">Log in</Link>
                  </Button>
                </SheetClose>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground print:hidden">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-bold">Dream Supreme Properties</p>
          <p className="mt-2 max-w-xs text-sm text-primary-foreground/70">
            Curated luxury sales and rentals across Gauteng, the Western Cape and the KZN North Coast.
          </p>
        </div>
        <div className="text-sm text-primary-foreground/80 flex flex-col gap-2">
          <p className="font-semibold text-gold mb-1">Company</p>
          <Link to="/about" className="hover:text-gold transition-colors">About Us</Link>
          <Link to="/contact" className="hover:text-gold transition-colors">Contact</Link>
        </div>
        <div className="text-sm text-primary-foreground/80 flex flex-col gap-2">
          <p className="font-semibold text-gold mb-1">Legal</p>
          <Link to="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center text-xs text-primary-foreground/60 max-w-7xl mx-auto">
        <p>© {new Date().getFullYear()} Dream Supreme Properties. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Sandton · Cape Town · Ballito</p>
      </div>
    </footer>
  );
}
