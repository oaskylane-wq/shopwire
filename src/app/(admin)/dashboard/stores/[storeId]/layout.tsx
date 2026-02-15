'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  Palette,
  Settings,
  ExternalLink,
  ArrowLeft,
  Store as StoreIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { Store } from '@/types';

interface StoreLayoutProps {
  params: Promise<{ storeId: string }>;
  children: React.ReactNode;
}

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '' },
  { label: 'Products', icon: Package, path: '/products' },
  { label: 'Categories', icon: FolderTree, path: '/categories' },
  { label: 'Orders', icon: ShoppingCart, path: '/orders' },
  { label: 'Customers', icon: Users, path: '/customers' },
  { label: 'Design', icon: Palette, path: '/design' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export default function StoreLayout({ params, children }: StoreLayoutProps) {
  const { storeId } = React.use(params);
  const pathname = usePathname();
  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStore() {
      try {
        const res = await fetch(`/api/stores/${storeId}`);
        if (res.ok) {
          const json = await res.json();
          setStore(json.data ?? json);
        }
      } catch {
        // silently handle fetch error
      } finally {
        setLoading(false);
      }
    }
    fetchStore();
  }, [storeId]);

  const basePath = `/dashboard/stores/${storeId}`;

  function isActive(itemPath: string) {
    const fullPath = `${basePath}${itemPath}`;
    if (itemPath === '') {
      return pathname === basePath || pathname === `${basePath}/`;
    }
    return pathname.startsWith(fullPath);
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex w-60 flex-col bg-zinc-800/50 backdrop-blur-xl border-r border-zinc-700/50">
        {/* Header */}
        <div className="p-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Stores
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20">
              <StoreIcon className="h-4 w-4 text-violet-400" />
            </div>
            <div className="flex-1 min-w-0">
              {loading ? (
                <div className="space-y-1.5">
                  <div className="h-4 w-24 animate-pulse rounded bg-zinc-700" />
                  <div className="h-3 w-16 animate-pulse rounded bg-zinc-700" />
                </div>
              ) : (
                <>
                  <p className="text-sm font-medium text-zinc-100 truncate">
                    {store?.name ?? 'Store'}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">
                    {store?.slug ? `${store.slug}.shopwire.com` : ''}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        <Separator />

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.label}
                href={`${basePath}${item.path}`}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-violet-500 text-white'
                    : 'text-zinc-400 hover:bg-zinc-700/50 hover:text-zinc-100'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Separator />

        {/* View Store Button */}
        <div className="p-3">
          {loading ? (
            <div className="h-10 w-full animate-pulse rounded-lg bg-zinc-700" />
          ) : store?.slug ? (
            <Button variant="outline" className="w-full" asChild>
              <a
                href={`/${store.slug}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
                View Store
              </a>
            </Button>
          ) : null}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
