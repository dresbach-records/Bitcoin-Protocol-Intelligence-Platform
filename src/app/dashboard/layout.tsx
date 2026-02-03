'use client';

import { AppHeader } from '@/components/dashboard/app-header';
import { DashboardNav } from '@/components/dashboard/dashboard-nav';
import { AppFooter } from '@/components/dashboard/app-footer';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader />
      <DashboardNav />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
      <AppFooter />
    </div>
  );
}
