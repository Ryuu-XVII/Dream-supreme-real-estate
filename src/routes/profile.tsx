import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Heart, Search, Trash2 } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PropertyCard } from "@/components/property-card";
import { useAuth } from "@/lib/auth";
import { updateUser } from "@/services/db/users";
import { getProperty } from "@/services/db/properties";
import { getUserSavedSearches, deleteSavedSearch } from "@/services/db/saved-searches";
import { listUserEnquiries } from "@/services/db/enquiries";
import { storage } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import type { Property, SavedSearch } from "@/types/models";
import type { Enquiry } from "@/services/db/enquiries";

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

  const [favourites, setFavourites] = useState<Property[]>([]);
  const [loadingFavourites, setLoadingFavourites] = useState(true);

  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const [loadingSearches, setLoadingSearches] = useState(true);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login", replace: true });
    if (user) {
      setForm({
        name: user.name || "",
        surname: user.surname || "",
        phone: user.phone || "",
      });
      loadFavourites();
      loadSavedSearches();
      if (user.email) {
        loadEnquiries(user.email);
      }
    }
  }, [loading, user, navigate]);

  const loadFavourites = async () => {
    if (!user) return;
    setLoadingFavourites(true);
    try {
      const savedIds = user.savedProperties || [];
      if (savedIds.length === 0) {
        setFavourites([]);
        return;
      }
      const props = await Promise.all(savedIds.map(id => getProperty(id).catch(() => null)));
      setFavourites(props.filter((p): p is Property => p !== null));
    } catch (err) {
      console.error("Failed to load favourites", err);
    } finally {
      setLoadingFavourites(false);
    }
  };

  const loadSavedSearches = async () => {
    if (!user?.uid) return;
    setLoadingSearches(true);
    try {
      const searches = await getUserSavedSearches(user.uid);
      setSavedSearches(searches);
    } catch (err) {
      console.error("Failed to load saved searches", err);
    } finally {
      setLoadingSearches(false);
    }
  };

  const loadEnquiries = async (email: string) => {
    setLoadingEnquiries(true);
    try {
      const results = await listUserEnquiries(email);
      setEnquiries(results);
    } catch (err) {
      console.error("Failed to load enquiries", err);
    } finally {
      setLoadingEnquiries(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.uid) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setUploadingPhoto(true);
    try {
      const storageRef = ref(storage, `users/${user.uid}/profile_${Date.now()}`);
      await uploadBytes(storageRef, file);
      const photoURL = await getDownloadURL(storageRef);
      
      await updateUser(user.uid, { photoURL });
      // Update local state if needed, but since we rely on auth context, we might need a reload or to update context. 
      // For now we can just show a toast and reload.
      toast.success("Profile photo updated");
      window.location.reload();
    } catch (error) {
      toast.error("Failed to upload photo");
      console.error(error);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return;
    setSaving(true);
    try {
      await updateUser(user.uid, {
        name: form.name,
        surname: form.surname,
        phone: form.phone,
      });
      toast.success("Profile updated successfully!");
      navigate({ to: "/" });
    } catch (err: any) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSearch = async (id: string) => {
    try {
      await deleteSavedSearch(id);
      setSavedSearches(savedSearches.filter(s => s.id !== id));
      toast.success("Saved search deleted");
    } catch (err) {
      toast.error("Failed to delete search");
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-16 text-sm text-muted-foreground">Loading profile…</main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="relative group cursor-pointer">
            <Avatar className="h-16 w-16">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.name || "Profile"} className="object-cover" />
              ) : (
                <AvatarFallback className="bg-primary text-lg text-primary-foreground">
                  {getInitials(user.name || user.email)}
                </AvatarFallback>
              )}
            </Avatar>
            <label className="absolute inset-0 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
              <span className="text-[10px] font-bold text-center">
                {uploadingPhoto ? "..." : "EDIT"}
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} disabled={uploadingPhoto} />
            </label>
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">{user.name || "Client"} {user.surname}</h1>
            <p className="text-sm text-muted-foreground">{user.email} • {user.role?.toUpperCase()}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="ml-auto"
            onClick={async () => {
              await signOut();
              navigate({ to: "/" });
            }}
          >
            Sign out
          </Button>
        </div>

        <Tabs defaultValue="wishlist" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="wishlist">My Wishlist</TabsTrigger>
            <TabsTrigger value="searches">Saved Searches</TabsTrigger>
            <TabsTrigger value="enquiries">Enquiries</TabsTrigger>
            <TabsTrigger value="account">Account Details</TabsTrigger>
          </TabsList>

          <TabsContent value="wishlist" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Saved Properties</h2>
              <p className="text-muted-foreground">Properties you have favourited.</p>
            </div>
            {loadingFavourites ? (
              <div className="text-sm text-muted-foreground">Loading favourites...</div>
            ) : favourites.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center">
                <Heart className="mb-4 h-12 w-12 text-muted-foreground/50" />
                <h3 className="text-lg font-semibold">No favourites yet</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Click the heart icon on any property to save it here.
                </p>
                <Button asChild className="mt-6" variant="outline">
                  <Link to="/">Explore Properties</Link>
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favourites.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="searches" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Saved Searches</h2>
              <p className="text-muted-foreground">Your configured search alerts.</p>
            </div>
            {loadingSearches ? (
              <div className="text-sm text-muted-foreground">Loading searches...</div>
            ) : savedSearches.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center">
                <Search className="mb-4 h-12 w-12 text-muted-foreground/50" />
                <h3 className="text-lg font-semibold">No saved searches</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Save your filters when searching to get notified of new properties.
                </p>
                <Button asChild className="mt-6" variant="outline">
                  <Link to="/">Start a Search</Link>
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {savedSearches.map((search) => (
                  <Card key={search.id}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{search.name}</CardTitle>
                      <CardDescription>
                        {search.criteria.suburbs?.join(", ") || "Any location"} • {search.criteria.listingType || "Any type"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground pb-4">
                      Max Price: {search.criteria.maxPrice ? `R ${(search.criteria.maxPrice/1000000).toFixed(1)}m` : "Any"}
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDeleteSearch(search.id!)}>
                        <Trash2 className="h-4 w-4 mr-2" /> Delete
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="enquiries" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Enquiry History</h2>
              <p className="text-muted-foreground">Properties you have inquired about.</p>
            </div>
            {loadingEnquiries ? (
              <div className="text-sm text-muted-foreground">Loading enquiries...</div>
            ) : enquiries.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center">
                <Search className="mb-4 h-12 w-12 text-muted-foreground/50" />
                <h3 className="text-lg font-semibold">No enquiries yet</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  When you inquire about a property, it will appear here.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {enquiries.map((enq) => (
                  <Card key={enq.id}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">
                        <Link to="/properties/$id" params={{ id: enq.propertyId }} className="hover:underline">
                          {enq.propertyTitle}
                        </Link>
                      </CardTitle>
                      <CardDescription>
                        {new Date(enq.createdAt?.seconds * 1000).toLocaleDateString()} • {enq.status.toUpperCase()}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground pb-4">
                      <p className="line-clamp-2 italic">"{enq.message}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="account">
            <Card>
              <form onSubmit={handleSaveProfile}>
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
                <CardFooter className="flex gap-2">
                  <Button type="submit" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>
                  {user.role !== "user" && (
                    <Button asChild type="button" variant="secondary">
                      <Link to="/dashboard">Go to Workspace</Link>
                    </Button>
                  )}
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <SiteFooter />
    </div>
  );
}
