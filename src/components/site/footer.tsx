import { Bitcoin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-6 md:py-8">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <Bitcoin className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for protocol intelligence.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground">&copy; {new Date().getFullYear()} BPIP. All rights reserved.</p>
      </div>
    </footer>
  );
}
