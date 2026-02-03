'use client';

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import {
  Bitcoin,
  LayoutDashboard,
  GanttChartSquare,
  Scale,
  ShieldCheck,
  Settings,
  LifeBuoy,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild size="icon" className="h-10 w-10">
            <Link href="/">
              <Bitcoin className="h-6 w-6 text-primary" />
            </Link>
          </Button>
          <span className="text-lg font-semibold">BPIP</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/dashboard" legacyBehavior passHref>
              <SidebarMenuButton isActive={pathname === '/dashboard'}>
                <LayoutDashboard />
                Protocol Health
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/dashboard/network-status" legacyBehavior passHref>
              <SidebarMenuButton
                isActive={pathname.startsWith('/dashboard/network-status')}
              >
                <GanttChartSquare />
                Network Status
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarGroup>
            <SidebarGroupLabel>Analysis</SidebarGroupLabel>
            <SidebarMenuItem>
              <Link
                href="/dashboard/economic-intelligence"
                legacyBehavior
                passHref
              >
                <SidebarMenuButton
                  isActive={pathname.startsWith(
                    '/dashboard/economic-intelligence'
                  )}
                >
                  <Scale />
                  Economic Intelligence
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link
                href="/dashboard/rules-validation"
                legacyBehavior
                passHref
              >
                <SidebarMenuButton
                  isActive={pathname.startsWith('/dashboard/rules-validation')}
                >
                  <ShieldCheck />
                  Rules & Validation
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Settings />
              Settings
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <LifeBuoy />
              Support
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
