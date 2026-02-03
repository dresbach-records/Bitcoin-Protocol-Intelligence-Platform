'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/lib/types';
import {
  LayoutDashboard,
  BarChart3,
  ShieldCheck,
  AlertTriangle,
  Bitcoin,
  Github,
} from 'lucide-react';

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: <LayoutDashboard />,
  },
  {
    title: 'Economic Intelligence',
    href: '/economics',
    icon: <BarChart3 />,
  },
  {
    title: 'Protocol Rules',
    href: '/rules',
    icon: <ShieldCheck />,
  },
  {
    title: 'Anomaly Detection',
    href: '/anomaly-detection',
    icon: <AlertTriangle />,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 rounded-lg p-2 text-foreground outline-none ring-sidebar-ring focus-visible:ring-2"
        >
          <Bitcoin className="size-8 shrink-0 text-primary" />
          <span className="font-headline text-xl font-semibold">BPIP</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.title}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <a
              href="https://github.com/firebase/studio"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <SidebarMenuButton tooltip="View on GitHub">
                <Github />
                <span>Source Code</span>
              </SidebarMenuButton>
            </a>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
