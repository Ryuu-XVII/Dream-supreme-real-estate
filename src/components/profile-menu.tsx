import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, User2, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth";

function getInitials(name?: string | null) {
  if (!name) return "?";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function ProfileMenu({ variant = "light" }: { variant?: "light" | "dark" }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="flex items-center gap-4">
        <Link to="/login" className="text-sm font-medium hover:underline underline-offset-4">Log in</Link>
        <Button asChild size="sm" className="hidden sm:inline-flex">
          <Link to="/register">Register</Link>
        </Button>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 transition-colors ${
            variant === "dark"
              ? "border-primary-foreground/20 hover:bg-primary-foreground/10"
              : "border-border hover:bg-accent"
          }`}
          aria-label="Open profile menu"
        >
          <Avatar className="h-7 w-7">
            <AvatarFallback className="bg-primary text-xs text-primary-foreground">
              {getInitials(user.name || user.email)}
            </AvatarFallback>
          </Avatar>
          <span className="hidden text-sm font-medium sm:inline">{user.name || user.email}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <span className="block text-sm font-semibold">{user.name || user.email}</span>
          <span className="block text-xs font-normal text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/profile">
            <User2 className="h-4 w-4" /> My Profile & Wishlist
          </Link>
        </DropdownMenuItem>
        {user.role !== "user" && (
          <DropdownMenuItem asChild>
            <Link to="/dashboard/deals">
              <LayoutDashboard className="h-4 w-4" /> Agent workspace
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            signOut();
            navigate({ to: "/" });
          }}
        >
          <LogOut className="h-4 w-4" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
