'use client';

import { AppHeader } from '@/components/dashboard/app-header';
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { AppFooter } from '@/components/dashboard/app-footer';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      <AppFooter />
    </div>
  );
}
