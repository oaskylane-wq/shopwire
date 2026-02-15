'use client';

import { use, useState, useEffect, useCallback } from 'react';
import { Package, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ProductCard } from '@/components/storefront/product-card';
import type { Product } from '@/types';

export default function ProductsPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = use(params);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchProducts = useCallback(async () => {
    try {
      const queryParams = new URLSearchParams();
      if (searchQuery) queryParams.set('search', searchQuery);
      const url = `/api/storefront/${storeSlug}/products${queryParams.toString() ? `?${queryParams}` : ''}`;
      const res = await fetch(url);
      const json = await res.json();
      if (json.data) {
        setProducts(json.data);
      }
    } catch {
      // Failed to fetch
    } finally {
      setLoading(false);
    }
  }, [storeSlug, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, searchQuery ? 300 : 0);
    return () => clearTimeout(timer);
  }, [fetchProducts, searchQuery]);

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <h1 className="text-3xl font-bold text-zinc-100">All Products</h1>
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (products.length === 0 && !searchQuery) {
    return (
      <div className="space-y-6 animate-fade-in">
        <h1 className="text-3xl font-bold text-zinc-100">All Products</h1>

        <div className="empty-state py-12">
          <Package className="empty-state-icon" />
          <h2 className="empty-state-title">No Products Available</h2>
          <p className="empty-state-description">
            Check back soon for new products
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <h1 className="text-3xl font-bold text-zinc-100">All Products</h1>
        <div className="flex items-center space-x-3">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-xs"
          />
          <Button variant="outline" size="icon">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="empty-state py-12">
          <Package className="empty-state-icon" />
          <p className="text-sm text-zinc-500">No products match your search</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              storeSlug={storeSlug}
            />
          ))}
        </div>
      )}
    </div>
  );
}
