'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { themes } from '@/lib/themes';

const themeList = Object.values(themes);

export default function NewStorePage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    primaryColor: '#8b5cf6',
    fontFamily: 'Inter',
    theme: 'modern-dark',
    accentColor: '#8b5cf6',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/stores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to create store');
        return;
      }

      router.push(`/dashboard/stores/${data.data?.id || ''}`);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">Create Store</h1>
          <p className="text-sm text-zinc-500 mt-1">
            Step {step} of 2 — {step === 1 ? 'Store Details' : 'Choose Theme'}
          </p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2">
        <div className={cn(
          'h-1 flex-1 rounded-full transition-colors',
          'bg-violet-500'
        )} />
        <div className={cn(
          'h-1 flex-1 rounded-full transition-colors',
          step === 2 ? 'bg-violet-500' : 'bg-zinc-700'
        )} />
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Store Details */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Store Information</CardTitle>
              <CardDescription>
                Enter the basic details for your new store
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name">Store Name</Label>
                <Input
                  id="name"
                  placeholder="My Awesome Store"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">Store URL</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="slug"
                    placeholder="my-awesome-store"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                    required
                  />
                  <span className="text-sm text-zinc-500 whitespace-nowrap">
                    .shopwire.com
                  </span>
                </div>
                <p className="text-xs text-zinc-500">
                  This will be your store&apos;s subdomain
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="A brief description of your store"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    id="primaryColor"
                    value={formData.primaryColor}
                    onChange={(e) =>
                      setFormData({ ...formData, primaryColor: e.target.value, accentColor: e.target.value })
                    }
                    className="h-10 w-20 rounded-lg cursor-pointer border border-zinc-700"
                  />
                  <Input
                    value={formData.primaryColor}
                    onChange={(e) =>
                      setFormData({ ...formData, primaryColor: e.target.value, accentColor: e.target.value })
                    }
                    placeholder="#8b5cf6"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Link href="/dashboard">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
                <Button
                  type="button"
                  disabled={!formData.name || !formData.slug}
                  onClick={() => setStep(2)}
                >
                  Next: Choose Theme
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Theme Selection */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Choose a Theme</CardTitle>
              <CardDescription>
                Select a theme for your storefront. You can customize it later.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {themeList.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, theme: theme.id })}
                    className={cn(
                      'relative p-4 rounded-xl border-2 text-left transition-all',
                      formData.theme === theme.id
                        ? 'border-violet-500 bg-violet-500/10'
                        : 'border-zinc-700/50 hover:border-zinc-600'
                    )}
                  >
                    {formData.theme === theme.id && (
                      <div className="absolute top-3 right-3 h-5 w-5 bg-violet-500 rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                    {/* Theme preview swatch */}
                    <div
                      className="h-20 rounded-lg mb-3 flex items-center justify-center overflow-hidden"
                      style={{ backgroundColor: theme.previewBg }}
                    >
                      <div className="flex gap-2">
                        <div
                          className="w-10 h-10 rounded-lg"
                          style={{ backgroundColor: theme.previewCard }}
                        />
                        <div
                          className="w-10 h-10 rounded-lg"
                          style={{ backgroundColor: theme.previewAccent }}
                        />
                        <div
                          className="w-10 h-10 rounded-lg"
                          style={{ backgroundColor: theme.previewCard }}
                        />
                      </div>
                    </div>
                    <p className="font-medium text-zinc-100">{theme.name}</p>
                    <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{theme.description}</p>
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-4">
                <Button type="button" variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Creating...' : 'Create Store'}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </form>
    </div>
  );
}
