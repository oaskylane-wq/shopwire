'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Trash2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Store } from '@/types';

export default function StoreSettingsPage({ params }: { params: Promise<{ storeId: string }> }) {
  const { storeId } = React.use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Form state
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#8b5cf6');
  const [isPublished, setIsPublished] = useState(false);

  useEffect(() => {
    async function fetchStore() {
      try {
        const res = await fetch(`/api/stores/${storeId}`);
        const json = await res.json();
        if (res.ok && json.data) {
          const store: Store = json.data;
          setName(store.name || '');
          setSlug(store.slug || '');
          setDescription(store.description || '');
          setPrimaryColor(store.primaryColor || '#8b5cf6');
          setIsPublished(store.isPublished ?? false);
        } else {
          setError('Store not found');
        }
      } catch {
        setError('Failed to load store');
      } finally {
        setLoading(false);
      }
    }
    fetchStore();
  }, [storeId]);

  const handleSave = async () => {
    setSaving(true);
    setError('');

    try {
      const res = await fetch(`/api/stores/${storeId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          slug,
          description: description || undefined,
          primaryColor,
          isPublished,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Failed to update store');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this store? This action cannot be undone.')) return;
    if (!confirm('This will permanently delete the store and all its data. Type confirm to proceed.')) return;

    try {
      const res = await fetch(`/api/stores/${storeId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        router.push('/dashboard');
      } else {
        const json = await res.json();
        setError(json.error || 'Failed to delete store');
      }
    } catch {
      setError('Failed to delete store');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-zinc-100">Store Settings</h1>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 text-sm">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>General</CardTitle>
          <CardDescription>
            Update your store name, URL, and description
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Store Name</Label>
            <Input
              id="name"
              placeholder="My Awesome Store"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Slug</Label>
            <div className="flex items-center space-x-2">
              <Input
                id="slug"
                placeholder="my-awesome-store"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
              <span className="text-sm text-zinc-500 whitespace-nowrap">.shopwire.com</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="A brief description of your store"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize the look and feel of your storefront
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="primaryColor">Primary Color</Label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                id="primaryColor"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="h-10 w-20 rounded-lg cursor-pointer border border-zinc-700"
              />
              <Input
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="flex-1"
                placeholder="#8b5cf6"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Publishing</CardTitle>
          <CardDescription>
            Control whether your store is visible to customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <label htmlFor="published" className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              id="published"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-violet-500 focus:ring-violet-500"
            />
            <div>
              <p className="font-medium text-zinc-100">Published</p>
              <p className="text-sm text-zinc-500">
                When published, your store will be accessible at {slug || 'your-slug'}.shopwire.com
              </p>
            </div>
          </label>
        </CardContent>
      </Card>

      <Card className="border-red-500/20">
        <CardHeader>
          <CardTitle className="text-red-400">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible and destructive actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-zinc-100">Delete Store</p>
              <p className="text-sm text-zinc-500">
                Permanently delete this store and all of its data including products, orders, and customers.
              </p>
            </div>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Store
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
