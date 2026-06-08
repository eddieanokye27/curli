import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
} from "@/src/components/ui/sidebar";
import Link from "next/link";

import { Wallet, User } from "lucide-react";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup />
        <Link href="/settings/hair_profile">
          <SidebarMenuItem>
            <SidebarMenuButton>
              <User className="h-4 w-4" />
              Hair Profile
            </SidebarMenuButton>
          </SidebarMenuItem>
        </Link>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <Wallet className="h-4 w-4" />
            Payment Options
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
