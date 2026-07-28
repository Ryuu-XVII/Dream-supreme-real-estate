import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { updateUser } from "@/services/db/users";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function getInitials(name?: string | null) {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

function ProfilePage() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    surname: "",
    phone: "",
  });

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login", replace: true });
    if (user) {
      setForm({
        name: user.name || "",
        surname: user.surname || "",
        phone: user.phone || "",
      });
    }
  }, [loading, user, navigate]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return; // Note: user object comes from AuthUser (FirebaseUser + profile)
    setSaving(true);
    try {
      await updateUser(user.uid, {
        name: form.name,
        surname: form.surname,
        phone: form.phone,
      });
      // Force reload or just show success
      toast.success("Profile updated successfully!");
      // Since useAuth doesn't actively poll, a hard refresh might be needed to see changes in the header, 
      // or we can just rely on the form state. Let's trigger a soft reload:
      window.location.reload();
    } catch (err: any) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) {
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
            <AvatarFallback className="bg-primary text-lg text-primary-foreground">{getInitials(user.name || user.email)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">{user.name || "Agent"} {user.surname}</h1>
            <p className="text-sm text-muted-foreground">{user.email} • {user.role?.toUpperCase()}</p>
          </div>
        </div>

        <Card className="mt-8">
          <form onSubmit={handleSave}>
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>Update your personal information below.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">First Name</Label>
                  <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="surname">Surname</Label>
                  <Input id="surname" required value={form.surname} onChange={(e) => setForm({ ...form, surname: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" disabled value={user.email || ""} />
                <p className="text-xs text-muted-foreground">Email address cannot be changed.</p>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2 sm:justify-between">
              <div className="flex gap-2">
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
                <Button asChild type="button" variant="secondary">
                  <Link to="/dashboard">Go to Workspace</Link>
                </Button>
              </div>
              <Button
                type="button"
                variant="ghost"
                className="ml-auto"
                onClick={async () => {
                  await signOut();
                  navigate({ to: "/" });
                }}
              >
                Sign out
              </Button>
            </CardFooter>
          </form>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
