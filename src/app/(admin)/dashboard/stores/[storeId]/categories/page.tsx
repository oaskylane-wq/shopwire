'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, FolderTree, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Category } from '@/types';

export default function StoreCategoriesPage({ params }: { params: Promise<{ storeId: string }> }) {
  const { storeId } = React.use(params);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch(`/api/stores/${storeId}/categories`);
        const json = await res.json();
        if (json.data) {
          setCategories(json.data);
        }
      } catch {
        // Failed to fetch categories
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, [storeId]);

  const handleDelete = async (categoryId: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      const res = await fetch(`/api/stores/${storeId}/categories/${categoryId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setCategories(categories.filter((c) => c.id !== categoryId));
      }
    } catch {
      // Failed to delete
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-zinc-100">Categories</h1>
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-zinc-100">Categories</h1>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </Button>
        </div>

        <div className="empty-state">
          <FolderTree className="empty-state-icon" />
          <h2 className="empty-state-title">No Categories Yet</h2>
          <p className="empty-state-description">
            Create categories to organize your products
          </p>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Your First Category
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-zinc-100">Categories</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Categories</CardTitle>
          <CardDescription>
            Organize your products with categories
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between p-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center">
                      <FolderTree className="h-5 w-5 text-zinc-500" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-zinc-100">{category.name}</p>
                    <p className="text-sm text-zinc-500">
                      {category.description || 'No description'}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href={`/dashboard/stores/${storeId}/categories/${category.id}`}>
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(category.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
