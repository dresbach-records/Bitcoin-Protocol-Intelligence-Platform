'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Protocol Health' },
  { href: '/dashboard/network-status', label: 'Network Status' },
  { href: '/dashboard/economic-intelligence', label: 'Economic Intelligence' },
  { href: '/dashboard/rules-validation', label: 'Rules & Validation' },
  { href: '/dashboard/anomaly-detection', label: 'Anomaly Detection' },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <div className="border-b border-border bg-background">
      <nav className="flex space-x-2 px-4 md:px-8" aria-label="Tabs">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              'whitespace-nowrap px-3 py-2.5 text-sm font-medium transition-colors border-b-2',
              pathname === item.href
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
