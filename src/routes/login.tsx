import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useMockAuth } from "@/lib/mock-auth";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({
    meta: [
      { title: "Log in | Dream Supreme Properties" },
      { name: "description", content: "Sign in to your Dream Supreme Properties account to manage saved homes and your agent workspace." },
      { property: "og:title", content: "Log in | Dream Supreme Properties" },
      { property: "og:description", content: "Sign in to manage saved homes, enquiries and your agent workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function LoginPage() {
  const { signIn } = useMockAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("jane@dreamsupreme.co.za");
  const [password, setPassword] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>Log in to your Dream Supreme account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                signIn(email.trim());
                toast.success("Signed in", { description: "Demo session started." });
                navigate({ to: "/profile" });
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required maxLength={72} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <Button type="submit" className="w-full">Log in</Button>
            </form>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              No account yet?{" "}
              <Link to="/register" className="font-semibold text-foreground underline-offset-4 hover:underline">
                Register
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
