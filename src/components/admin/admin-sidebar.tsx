'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Store,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Stores', href: '/dashboard/stores', icon: Store },
];

export function AdminSidebar() {
  const pathname = usePathname();

  // If we're inside a store context, hide the top-level sidebar
  // The store layout has its own sidebar
  const storeMatch = pathname.match(/^\/dashboard\/stores\/([^/]+)/);
  if (storeMatch && storeMatch[1] !== 'new') {
    return null;
  }

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 glass-card rounded-none border-l-0 border-t-0 border-b-0">
      {/* Logo */}
      <div className="flex items-center h-16 px-6 border-b border-zinc-700/50">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-bold gradient-text">Shopwire</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/dashboard' && pathname.startsWith(item.href + '/'));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all',
                isActive
                  ? 'bg-violet-500 text-white'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <Separator className="mx-4" />

      {/* User Section */}
      <div className="p-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-zinc-400 hover:text-zinc-100"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
