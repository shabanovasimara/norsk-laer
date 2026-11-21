import {
  BookOpen,
  FolderTree,
  HelpCircle,
  LayoutDashboard,
  Mail,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { useGetStatsQuery } from "@/modules/admin/adminApi";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/shared/components/ui/sidebar";

type NavItem = { to: string; label: string; icon: LucideIcon; end?: boolean };

const NAV: { title: string; items: NavItem[] }[] = [
  {
    title: "Ümumi",
    items: [{ to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true }],
  },
  {
    title: "Məzmun",
    items: [
      { to: "/admin/courses", label: "Kurslar", icon: BookOpen },
      { to: "/admin/categories", label: "Kateqoriyalar", icon: FolderTree },
      { to: "/admin/faq", label: "FAQ", icon: HelpCircle },
    ],
  },
  {
    title: "İdarəetmə",
    items: [
      { to: "/admin/users", label: "İstifadəçilər", icon: Users },
      { to: "/admin/messages", label: "Mesajlar", icon: Mail },
    ],
  },
];

export function AdminSidebar() {
  const { pathname } = useLocation();
  const { data: stats } = useGetStatsQuery();
  const { setOpenMobile } = useSidebar();
  const badges: Record<string, number | undefined> = {
    "/admin/messages": stats?.totals.unreadMessages,
  };

  const isActive = (item: NavItem) =>
    item.end ? pathname === item.to : pathname.startsWith(item.to);

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <Link to="/admin" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-sm font-black text-white">
            No
          </span>
          <span className="leading-tight">
            <span className="block font-bold">Norsk Lær</span>
            <span className="block text-xs text-muted-foreground">Admin panel</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {NAV.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton asChild isActive={isActive(item)} tooltip={item.label}>
                      <NavLink to={item.to} end={item.end} onClick={() => setOpenMobile(false)}>
                        <item.icon />
                        <span>{item.label}</span>
                      </NavLink>
                    </SidebarMenuButton>
                    {badges[item.to] ? (
                      <SidebarMenuBadge className="bg-brand text-white">{badges[item.to]}</SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="p-4 text-xs text-muted-foreground">© Norsk Lær</SidebarFooter>
    </Sidebar>
  );
}
