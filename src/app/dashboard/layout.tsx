'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { AppHeader } from '@/components/dashboard/app-header';
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { AppFooter } from '@/components/dashboard/app-footer';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen flex-col bg-background">
        <Skeleton className="h-14 w-full border-b" />
        <div className="flex flex-1 overflow-hidden">
          <Skeleton className="h-full w-64 border-r" />
          <div className="flex-1 p-4 pt-6 md:p-8">
            <Skeleton className="mb-8 h-8 w-64" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-24 rounded-lg" />
                <Skeleton className="h-24 rounded-lg" />
                <Skeleton className="h-24 rounded-lg" />
                <Skeleton className="h-24 rounded-lg" />
            </div>
            <Skeleton className="mt-4 h-96 rounded-lg" />
          </div>
        </div>
        <Skeleton className="h-10 w-full border-t" />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col">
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
