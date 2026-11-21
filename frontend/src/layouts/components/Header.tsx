import { Bookmark, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import { useAuth } from "@/modules/auth/useAuth";
import { Logo } from "@/shared/components/Logo";
import { Button } from "@/shared/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/components/ui/sheet";
import { cn } from "@/shared/lib/utils";
import { UserMenu } from "./UserMenu";

const NAV_LINKS = [
  { to: "/", label: "Ana səhifə", end: true },
  { to: "/course", label: "Kurslar" },
  { to: "/about", label: "Haqqımızda" },
  { to: "/contact", label: "Əlaqə" },
];

// Bildetema-dakı kimi bordo header: solda loqo, sağda ağ çərçivəli düymələr
export function Header() {
  const { isAuthenticated } = useAuth();

  const outlineBtn =
    "border-white/70 bg-transparent text-white hover:bg-white hover:text-brand dark:bg-transparent";

  return (
    <header className="sticky top-0 z-40 bg-brand text-white shadow-sm">
      <div className="container mx-auto flex h-18 items-center gap-6 px-4">
        <Logo light />

        <nav aria-label="Əsas menyu" className="ml-4 hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10",
                  isActive ? "bg-white/15 text-white" : "text-white/85",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Button asChild variant="outline" className={cn(outlineBtn, "hidden sm:inline-flex")}>
            <Link to="/my-collection">
              <Bookmark /> Kolleksiyam
            </Link>
          </Button>

          {isAuthenticated ? (
            <UserMenu />
          ) : (
            <>
              <Button asChild variant="outline" className={cn(outlineBtn, "hidden sm:inline-flex")}>
                <Link to="/login">Daxil ol</Link>
              </Button>
              <Button asChild className="bg-white text-brand hover:bg-white/90">
                <Link to="/register">Qeydiyyat</Link>
              </Button>
            </>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className={cn(outlineBtn, "lg:hidden")}
                aria-label="Menyunu aç"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menyu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {[...NAV_LINKS, { to: "/my-collection", label: "Kolleksiyam", end: false }].map(
                  (link) => (
                    <SheetClose asChild key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.end}
                        className={({ isActive }) =>
                          cn(
                            "rounded-lg px-3 py-2.5 text-sm font-medium",
                            isActive ? "bg-accent text-brand" : "hover:bg-muted",
                          )
                        }
                      >
                        {link.label}
                      </NavLink>
                    </SheetClose>
                  ),
                )}
                {!isAuthenticated && (
                  <SheetClose asChild>
                    <Link to="/login" className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted">
                      Daxil ol
                    </Link>
                  </SheetClose>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
