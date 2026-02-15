'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Package, Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/types';

export default function StoreProductsPage({ params }: { params: Promise<{ storeId: string }> }) {
  const { storeId } = React.use(params);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(`/api/stores/${storeId}/products`);
        const json = await res.json();
        if (json.data) {
          setProducts(json.data);
        }
      } catch {
        // Failed to fetch products
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [storeId]);

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`/api/stores/${storeId}/products/${productId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setProducts(products.filter((p) => p.id !== productId));
      }
    } catch {
      // Failed to delete
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-zinc-100">Products</h1>
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-zinc-100">Products</h1>
          <Link href={`/dashboard/stores/${storeId}/products/new`}>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </Link>
        </div>

        <div className="empty-state">
          <Package className="empty-state-icon" />
          <h2 className="empty-state-title">No Products Yet</h2>
          <p className="empty-state-description">
            Add your first product to start selling
          </p>
          <Link href={`/dashboard/stores/${storeId}/products/new`}>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Product
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-zinc-100">Products</h1>
        <Link href={`/dashboard/stores/${storeId}/products/new`}>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="glass-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    {product.images[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center">
                        <ImageIcon className="h-5 w-5 text-zinc-500" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-zinc-100">{product.name}</p>
                      <p className="text-sm text-zinc-500">{product.slug}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>${Number(product.basePrice).toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant="secondary">In Stock</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={product.isFeatured ? 'default' : 'secondary'}>
                    {product.isFeatured ? 'Featured' : 'Standard'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end space-x-2">
                    <Link href={`/dashboard/stores/${storeId}/products/${product.id}`}>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
