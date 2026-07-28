import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { Mail, MailOpen, User, Phone, Home, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { listAgentEnquiries, markEnquiryRead, type Enquiry } from "@/services/db/enquiries";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const Route = createFileRoute("/dashboard/inbox")({
  component: InboxPage,
});

function InboxPage() {
  const { user } = useAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.uid) {
      loadEnquiries();
    }
  }, [user]);

  const loadEnquiries = async () => {
    try {
      const data = await listAgentEnquiries(user!.uid);
      setEnquiries(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load enquiries");
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await markEnquiryRead(id);
      setEnquiries(enquiries.map((e) => (e.id === id ? { ...e, status: "read" } : e)));
      toast.success("Marked as read");
    } catch {
      toast.error("Failed to update status");
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Loading inbox...</div>;
  }

  const unreadCount = enquiries.filter(e => e.status === "unread").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Enquiry Inbox</h1>
          <p className="text-sm text-muted-foreground">
            {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {enquiries.length === 0 ? (
        <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed border-border">
          <Mail className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-4" />
          <h3 className="text-lg font-medium text-foreground">No enquiries yet</h3>
          <p className="text-sm text-muted-foreground">When clients contact you about your properties, they'll appear here.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {enquiries.map((enquiry) => (
            <Card key={enquiry.id} className={enquiry.status === "unread" ? "border-primary/50 shadow-sm bg-primary/5" : "bg-card"}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{enquiry.userName}</h3>
                          {enquiry.status === "unread" && (
                            <Badge variant="default" className="h-5 px-1.5 text-[10px]">NEW</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <Home className="h-3.5 w-3.5" />
                          <Link to="/properties/$id" params={{ id: enquiry.propertyId }} className="hover:underline text-primary">
                            {enquiry.propertyTitle}
                          </Link>
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {enquiry.createdAt ? formatDistanceToNow(enquiry.createdAt.toDate(), { addSuffix: true }) : "Just now"}
                      </span>
                    </div>

                    <div className="bg-background rounded-lg p-4 text-sm whitespace-pre-wrap border border-border">
                      {enquiry.message}
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <a href={`mailto:${enquiry.userEmail}`} className="flex items-center gap-1.5 hover:text-foreground">
                        <Mail className="h-4 w-4" /> {enquiry.userEmail}
                      </a>
                      <a href={`tel:${enquiry.userPhone}`} className="flex items-center gap-1.5 hover:text-foreground">
                        <Phone className="h-4 w-4" /> {enquiry.userPhone}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex md:flex-col justify-end gap-2 md:w-32 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
                    {enquiry.status === "unread" ? (
                      <Button variant="outline" size="sm" className="w-full" onClick={() => handleMarkRead(enquiry.id!)}>
                        <CheckCircle2 className="h-4 w-4 mr-2" /> Mark Read
                      </Button>
                    ) : (
                      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground w-full h-9 bg-muted/50 rounded-md">
                        <MailOpen className="h-4 w-4" /> Read
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
