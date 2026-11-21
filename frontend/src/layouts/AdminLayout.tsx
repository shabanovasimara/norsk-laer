import { ExternalLink } from "lucide-react";
import { Link, Outlet, useMatches } from "react-router-dom";

import { Button } from "@/shared/components/ui/button";
import { Separator } from "@/shared/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/shared/components/ui/sidebar";
import { AdminSidebar } from "./components/AdminSidebar";
import { UserMenu } from "./components/UserMenu";

export function AdminLayout() {
  const matches = useMatches();
  const title =
    [...matches].reverse().map((m) => (m.handle as { title?: string } | undefined)?.title).find(Boolean) ??
    "Admin";

  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset className="bg-secondary/40">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-5!" />
          <h1 className="font-semibold">{title}</h1>
          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/" target="_blank">
                <ExternalLink /> Sayta bax
              </Link>
            </Button>
            <UserMenu variant="dark" />
          </div>
        </header>
        <div className="flex-1 p-4 md:p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
