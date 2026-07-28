import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

const STORAGE_KEY = "dsp-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay so the banner slides in smoothly after page load
    const timer = setTimeout(() => {
      const accepted = localStorage.getItem(STORAGE_KEY);
      if (!accepted) setVisible(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 animate-in slide-in-from-bottom duration-500"
    >
      <div className="mx-auto max-w-5xl px-4 pb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-border bg-card/95 backdrop-blur-lg p-5 shadow-xl">
          <ShieldCheck className="h-6 w-6 text-gold shrink-0 hidden sm:block" />
          <p className="flex-1 text-sm text-muted-foreground leading-relaxed">
            We use cookies to improve your browsing experience and analyse site traffic. By continuing to use this site, you agree to our use of cookies in accordance with our{" "}
            <span className="text-foreground font-medium underline underline-offset-4 cursor-pointer">Privacy Policy</span> and the Protection of Personal Information Act (POPIA).
          </p>
          <div className="flex gap-2 shrink-0">
            <Button size="sm" onClick={accept}>
              Accept
            </Button>
            <Button size="sm" variant="ghost" onClick={accept}>
              Dismiss
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
