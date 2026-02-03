'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  GanttChartSquare,
  Scale,
  ShieldCheck,
  Settings,
  LifeBuoy,
  AlertTriangle,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Protocol Health', icon: LayoutDashboard },
  { href: '/dashboard/network-status', label: 'Network Status', icon: GanttChartSquare },
  { href: '/dashboard/economic-intelligence', label: 'Economic Intelligence', icon: Scale },
  { href: '/dashboard/rules-validation', label: 'Rules & Validation', icon: ShieldCheck },
  { href: '/dashboard/anomaly-detection', label: 'Anomaly Detection', icon: AlertTriangle },
];

const bottomNavItems = [
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
    { href: '/dashboard/support', label: 'Support', icon: LifeBuoy },
];


const NavLink = ({ item }: { item: { href: string; label: string; icon: React.ElementType } }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
        isActive && "bg-muted text-primary"
      )}
    >
      <Icon className="h-4 w-4" />
      {item.label}
    </Link>
  );
};


export function DashboardSidebar() {
  return (
    <aside className="hidden md:flex h-full flex-col border-r bg-background w-64">
      <nav className="flex flex-col gap-1 p-4 font-medium flex-1">
        {navItems.map((item) => <NavLink key={item.href} item={item} />)}
      </nav>
      <div className="mt-auto p-4">
         <nav className="flex flex-col gap-1 font-medium">
            {bottomNavItems.map((item) => <NavLink key={item.href} item={item} />)}
        </nav>
      </div>
    </aside>
  );
}
