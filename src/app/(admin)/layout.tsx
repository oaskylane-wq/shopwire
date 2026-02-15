'use client';

import { usePathname } from 'next/navigation';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { MobileNav } from '@/components/admin/mobile-nav';
import { SessionProvider } from '@/components/providers/session-provider';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // Store-scoped pages have their own sidebar via the store layout
  const storeMatch = pathname.match(/^\/dashboard\/stores\/([^/]+)/);
  const isStoreContext = storeMatch && storeMatch[1] !== 'new';

  return (
    <SessionProvider>
      <div className="h-screen flex overflow-hidden bg-zinc-950">
        {/* Sidebar for desktop — hidden in store context */}
        <AdminSidebar />

        {/* Main content */}
        <main className={`flex-1 ${isStoreContext ? '' : 'md:pl-64'} pb-16 md:pb-0 overflow-y-auto`}>
          {isStoreContext ? (
            children
          ) : (
            <div className="container mx-auto px-4 py-8 max-w-7xl">
              {children}
            </div>
          )}
        </main>

        {/* Mobile navigation */}
        <MobileNav />
      </div>
    </SessionProvider>
  );
}
