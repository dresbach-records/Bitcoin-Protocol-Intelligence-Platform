'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { useUser, useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import { LogIn, LogOut } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { isMobile } = useSidebar();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const title = useMemo(() => {
    if (pathname === '/dashboard') return 'Protocol Observability';
    if (pathname === '/economics') return 'Economic Intelligence';
    if (pathname === '/rules') return 'Protocol Rules & Validation';
    if (pathname === '/anomaly-detection') return 'Anomaly Detection';
    if (pathname.startsWith('/login')) return 'Login';
    if (pathname.startsWith('/signup')) return 'Sign Up';
    return 'BPIP';
  }, [pathname]);

  const handleLogout = () => {
    if (auth) {
      auth.signOut();
      router.push('/login');
    }
  };

  const handleLogin = () => {
    router.push('/login');
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        {isMobile && (
          <SidebarTrigger className="h-8 w-8 [&_svg]:h-5 [&_svg]:w-5" />
        )}
        <h1 className="font-headline text-lg font-semibold text-foreground sm:text-xl">
          {title}
        </h1>
      </div>
      <div className="flex items-center">
        {!isUserLoading &&
          (user ? (
            <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Logout">
              <LogOut className="h-5 w-5" />
            </Button>
          ) : (
             pathname !== '/login' && pathname !== '/signup' && (
              <Button variant="ghost" onClick={handleLogin}>
                <LogIn className="mr-2" />
                Login
              </Button>
            )
          ))}
      </div>
    </header>
  );
}
