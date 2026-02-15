'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Store,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const mobileNavigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Stores', href: '/dashboard/stores', icon: Store },
];

export function MobileNav() {
  const pathname = usePathname();

  // If we're inside a store context, hide this nav (store layout has its own)
  const storeMatch = pathname.match(/^\/dashboard\/stores\/([^/]+)/);
  if (storeMatch && storeMatch[1] !== 'new') {
    return null;
  }

  return (
    <div className="mobile-nav md:hidden">
      <nav className="flex items-center justify-around h-16 px-2">
        {mobileNavigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all',
                isActive
                  ? 'text-violet-500'
                  : 'text-zinc-400'
              )}
            >
              <item.icon className={cn('h-5 w-5', isActive && 'scale-110')} />
              <span className="text-xs font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
