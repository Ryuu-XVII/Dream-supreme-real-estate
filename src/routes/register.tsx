import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useMockAuth } from "@/lib/mock-auth";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
  head: () => ({
    meta: [
      { title: "Create an account | Dream Supreme Properties" },
      { name: "description", content: "Register with Dream Supreme Properties to save listings, track enquiries and access the agent workspace." },
      { property: "og:title", content: "Create an account | Dream Supreme Properties" },
      { property: "og:description", content: "Save listings, track enquiries and access the agent workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function RegisterPage() {
  const { register } = useMockAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Create your account</CardTitle>
            <CardDescription>Join Dream Supreme Properties in a few seconds.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.name.trim() || !form.email.trim()) return;
                register({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() });
                toast.success("Account created", { description: "Demo profile ready." });
                navigate({ to: "/profile" });
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" required maxLength={100} value={form.name} onChange={set("name")} placeholder="Thabo Mokoena" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required maxLength={255} value={form.email} onChange={set("email")} placeholder="you@example.co.za" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Mobile number</Label>
                <Input id="phone" type="tel" maxLength={20} value={form.phone} onChange={set("phone")} placeholder="+27 82 000 0000" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required maxLength={72} value={form.password} onChange={set("password")} placeholder="••••••••" />
              </div>
              <Button type="submit" className="w-full">Create account</Button>
            </form>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already registered?{" "}
              <Link to="/login" className="font-semibold text-foreground underline-offset-4 hover:underline">
                Log in
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
