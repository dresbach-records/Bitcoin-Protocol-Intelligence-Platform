'use client';

import { Bitcoin, ChevronDown, Circle, LogOut, Settings, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { signOut } from '@/firebase/auth';
import { Skeleton } from '../ui/skeleton';

export function AppHeader() {
    const router = useRouter();
    const { user, loading } = useAuth();

    const handleSignOut = async () => {
        await signOut();
        router.push('/login');
    };

    if (loading) {
        return (
            <header className="flex h-14 flex-shrink-0 items-center border-b bg-background px-6 z-10">
                <div className="flex items-center gap-3">
                    <Bitcoin className="h-6 w-6 text-primary" />
                    <span className="text-lg font-semibold">BPIP</span>
                    <Badge variant="outline">Mainnet</Badge>
                </div>
                 <div className="ml-auto flex items-center gap-4">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-9 w-40" />
                 </div>
            </header>
        );
    }

    return (
        <header className="flex h-14 flex-shrink-0 items-center border-b bg-background px-6 z-10">
            <div className="flex items-center gap-3">
                <Bitcoin className="h-6 w-6 text-primary" />
                <span className="text-lg font-semibold">BPIP</span>
                <Badge variant="outline">Mainnet</Badge>
            </div>

            <div className="ml-auto flex items-center gap-4">
                 <div className="flex items-center gap-2 text-sm">
                    <Circle className="h-2.5 w-2.5 fill-green-500 text-green-500" />
                    <span className="text-muted-foreground hidden md:inline">Protocol Health: Normal</span>
                </div>
                {user ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="flex items-center gap-2">
                               <UserIcon className="h-4 w-4" />
                                <span className="hidden sm:inline">{user.email}</span>
                                <ChevronDown className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => router.push('/dashboard/settings')}>
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleSignOut}>
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Logout</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                     <Button asChild variant="ghost">
                        <Link href="/login">Log In</Link>
                     </Button>
                )}
            </div>
        </header>
    );
}
