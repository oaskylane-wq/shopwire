'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Store as StoreIcon, ExternalLink, Package, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Store } from '@/types';

interface StoreWithStats extends Store {
  _count?: {
    products: number;
    orders: number;
  };
}

export default function StoresPage() {
  const [stores, setStores] = useState<StoreWithStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStores() {
      try {
        const res = await fetch('/api/stores');
        const json = await res.json();
        if (json.data) {
          setStores(json.data);
        }
      } catch {
        // Failed to fetch
      } finally {
        setLoading(false);
      }
    }
    fetchStores();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-zinc-100">Stores</h1>
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (stores.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-zinc-100">Stores</h1>
          <Link href="/dashboard/stores/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Store
            </Button>
          </Link>
        </div>

        <div className="empty-state">
          <StoreIcon className="empty-state-icon" />
          <h2 className="empty-state-title">No Stores Yet</h2>
          <p className="empty-state-description">
            Create your first store to start selling products online.
          </p>
          <Link href="/dashboard/stores/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Store
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-zinc-100">Stores</h1>
        <Link href="/dashboard/stores/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Store
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <Link key={store.id} href={`/dashboard/stores/${store.id}`}>
            <Card className="hover:border-violet-500/50 transition-all cursor-pointer group h-full">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    {store.logo ? (
                      <img
                        src={store.logo}
                        alt={store.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-violet-500 rounded-lg flex items-center justify-center">
                        <StoreIcon className="h-5 w-5 text-white" />
                      </div>
                    )}
                    <div>
                      <CardTitle className="group-hover:text-violet-400 transition-colors">
                        {store.name}
                      </CardTitle>
                      <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                        {store.slug}.shopwire.com
                        <ExternalLink className="h-3 w-3" />
                      </p>
                    </div>
                  </div>
                  <Badge variant={store.isPublished ? 'success' : 'warning'}>
                    {store.isPublished ? 'Live' : 'Draft'}
                  </Badge>
                </div>
                {store.description && (
                  <CardDescription className="mt-2 line-clamp-2">
                    {store.description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2 text-sm text-zinc-400">
                    <Package className="h-4 w-4" />
                    <span>{store._count?.products ?? 0} products</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-zinc-400">
                    <ShoppingCart className="h-4 w-4" />
                    <span>{store._count?.orders ?? 0} orders</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
