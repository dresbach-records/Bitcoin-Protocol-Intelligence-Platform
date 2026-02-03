'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';

export function Header() {
  const pathname = usePathname();
  const { isMobile } = useSidebar();

  const title = useMemo(() => {
    if (pathname === '/dashboard') return 'Protocol Observability';
    if (pathname === '/economics') return 'Economic Intelligence';
    if (pathname === '/rules') return 'Protocol Rules Validation';
    if (pathname === '/anomaly-detection') return 'Anomaly Detection';
    return 'BPIP';
  }, [pathname]);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 sm:px-6 lg:px-8">
      <h1 className="font-headline text-lg font-semibold text-foreground sm:text-xl">
        {title}
      </h1>
      {isMobile && (
        <SidebarTrigger className="h-8 w-8 [&_svg]:h-5 [&_svg]:w-5" />
      )}
    </header>
  );
}
