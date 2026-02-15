'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Plus,
  ClipboardList,
  Palette,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { StatsCard } from '@/components/admin/stats-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Store, AnalyticsOverview } from '@/types';

interface StoreDashboardPageProps {
  params: Promise<{ storeId: string }>;
}

export default function StoreDashboardPage({ params }: StoreDashboardPageProps) {
  const { storeId } = React.use(params);
  const [store, setStore] = useState<Store | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [storeRes, analyticsRes] = await Promise.all([
          fetch(`/api/stores/${storeId}`),
          fetch(`/api/stores/${storeId}/analytics`),
        ]);

        if (storeRes.ok) {
          const storeJson = await storeRes.json();
          setStore(storeJson.data ?? storeJson);
        }

        if (analyticsRes.ok) {
          const analyticsJson = await analyticsRes.json();
          setAnalytics(analyticsJson.data ?? analyticsJson);
        }
      } catch {
        // silently handle fetch error
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [storeId]);

  const basePath = `/dashboard/stores/${storeId}`;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">
          {store?.name ?? 'Store'} Dashboard
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Overview of your store performance and quick actions.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Revenue"
          value={formatCurrency(analytics?.totalRevenue ?? 0)}
          icon={DollarSign}
        />
        <StatsCard
          title="Orders"
          value={analytics?.totalOrders ?? 0}
          icon={ShoppingCart}
        />
        <StatsCard
          title="Products"
          value={analytics?.topProducts?.length ?? 0}
          icon={Package}
        />
        <StatsCard
          title="Customers"
          value={0}
          icon={Users}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Recent Orders</CardTitle>
            <CardDescription>Latest orders from your store</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <ShoppingCart className="h-10 w-10 text-zinc-600 mb-3" />
              <p className="text-sm text-zinc-400">No orders yet</p>
              <p className="text-xs text-zinc-500 mt-1">
                Orders will appear here once customers start purchasing.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
              <CardDescription>Common store tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href={`${basePath}/products/new`}>
                  <Plus className="h-4 w-4" />
                  Add Product
                </Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href={`${basePath}/orders`}>
                  <ClipboardList className="h-4 w-4" />
                  View Orders
                </Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href={`${basePath}/design`}>
                  <Palette className="h-4 w-4" />
                  Store Design
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Store Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Store Overview</CardTitle>
              <CardDescription>Basic store information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">Name</p>
                <p className="text-sm text-zinc-100 mt-0.5">{store?.name ?? '--'}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">URL</p>
                <p className="text-sm text-zinc-100 mt-0.5">
                  {store?.slug ? `${store.slug}.shopwire.com` : '--'}
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider">Status</p>
                <span
                  className={cn(
                    'inline-flex items-center mt-0.5 rounded-full px-2 py-0.5 text-xs font-medium',
                    store?.isPublished
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-zinc-700/50 text-zinc-400'
                  )}
                >
                  {store?.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              {store?.slug && (
                <Button variant="outline" size="sm" className="w-full mt-2" asChild>
                  <a
                    href={`/${store.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View Store
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
