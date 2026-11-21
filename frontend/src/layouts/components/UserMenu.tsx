import { Bookmark, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "@/modules/auth/useAuth";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { initials } from "@/shared/lib/initials";


export function UserMenu({ variant = "light" }: { variant?: "light" | "dark" }) {
  const { user, isAdmin, logout } = useAuth();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-white/50"
        aria-label="İstifadəçi menyusu"
      >
        <Avatar className="size-9 border-2 border-white/70">
          <AvatarFallback
            className={variant === "light" ? "bg-white text-brand font-semibold" : "bg-brand text-white font-semibold"}
          >
            {user ? initials(user.fullName) : <UserRound className="size-4" />}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <p className="truncate font-semibold">{user?.fullName ?? "..."}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">{user?.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {isAdmin && (
          <DropdownMenuItem asChild>
            <Link to="/admin">
              <LayoutDashboard /> Admin panel
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <Link to="/my-collection">
            <Bookmark /> Kolleksiyam və kurslarım
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={logout}>
          <LogOut /> Çıxış
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
