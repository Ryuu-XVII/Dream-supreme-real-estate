import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { initials, useMockAuth } from "@/lib/mock-auth";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
  head: () => ({
    meta: [
      { title: "My profile | Dream Supreme Properties" },
      { name: "description", content: "Manage your Dream Supreme Properties account details, contact preferences and agent information." },
      { property: "og:title", content: "My profile | Dream Supreme Properties" },
      { property: "og:description", content: "Manage your account details and contact preferences." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function ProfilePage() {
  const { user, ready, updateProfile, signOut } = useMockAuth();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(user);

  useEffect(() => setDraft(user), [user]);
  useEffect(() => {
    if (ready && !user) navigate({ to: "/login", replace: true });
  }, [ready, user, navigate]);

  if (!ready || !user || !draft) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 text-sm text-muted-foreground">Loading profile…</main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-primary text-lg text-primary-foreground">{initials(user.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">{user.name}</h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
          <Badge variant="secondary" className="ml-auto">{user.role}</Badge>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Account details</CardTitle>
            <CardDescription>Update how clients and colleagues reach you.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                updateProfile(draft);
                toast.success("Profile updated");
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="p-name">Full name</Label>
                <Input id="p-name" maxLength={100} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-email">Email</Label>
                <Input id="p-email" type="email" maxLength={255} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-phone">Mobile</Label>
                <Input id="p-phone" type="tel" maxLength={20} value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-office">Office</Label>
                <Input id="p-office" maxLength={60} value={draft.office} onChange={(e) => setDraft({ ...draft, office: e.target.value })} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="p-bio">Bio</Label>
                <Textarea id="p-bio" rows={3} maxLength={500} value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} />
              </div>
              <div className="flex flex-wrap gap-2 sm:col-span-2">
                <Button type="submit">Save changes</Button>
                <Button asChild type="button" variant="secondary">
                  <Link to="/dashboard/deals">Go to workspace</Link>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="ml-auto"
                  onClick={() => {
                    signOut();
                    toast("Signed out");
                    navigate({ to: "/" });
                  }}
                >
                  Sign out
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
