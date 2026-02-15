'use client';

import { use, useState, useEffect, useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/storefront/product-card';
import { useTheme } from '@/components/providers/theme-provider';
import { getThemeConfig } from '@/lib/themes';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

export default function StorefrontHomePage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = use(params);
  const { theme } = useTheme();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([]);

  const themeConfig = theme ? getThemeConfig(theme.theme) : getThemeConfig('modern-dark');

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/storefront/${storeSlug}/products?featured=true`);
        const json = await res.json();
        if (json.data) {
          setFeaturedProducts(json.data);
        }
      } catch {
        // Failed to fetch
      }
    }
    fetchData();
  }, [storeSlug]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch(`/api/storefront/${storeSlug}`);
        const json = await res.json();
        if (json.data?.categories) {
          setCategories(json.data.categories);
        }
      } catch {
        // Failed to fetch
      }
    }
    fetchCategories();
  }, [storeSlug]);

  const heroTitle = theme?.heroTitle || 'Welcome to Our Store';
  const heroSubtitle = theme?.heroSubtitle || 'Discover amazing products at unbeatable prices';

  return (
    <div className={cn('space-y-16', theme?.showAnimations && 'animate-fade-in')}>
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden">
        {theme?.heroStyle === 'video' && theme.heroVideoUrl ? (
          <div className="relative h-96 md:h-[500px]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={theme.heroVideoUrl} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{heroTitle}</h1>
              <p className="text-lg md:text-xl text-white/80 mb-8">{heroSubtitle}</p>
              <Link href={`/${storeSlug}/products`}>
                <Button size="lg" style={{ backgroundColor: theme?.accentColor }}>
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        ) : theme?.heroStyle === 'image' && theme.heroImageUrl ? (
          <div className="relative h-96 md:h-[500px]">
            <img
              src={theme.heroImageUrl}
              alt="Hero"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{heroTitle}</h1>
              <p className="text-lg md:text-xl text-white/80 mb-8">{heroSubtitle}</p>
              <Link href={`/${storeSlug}/products`}>
                <Button size="lg" style={{ backgroundColor: theme?.accentColor }}>
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        ) : theme?.heroStyle === 'minimal' ? (
          <div className="py-16 md:py-24 text-center">
            <h1 className={cn('text-4xl md:text-6xl font-bold mb-4', themeConfig.text)}>
              {heroTitle}
            </h1>
            <p className={cn('text-lg md:text-xl mb-8', themeConfig.textMuted)}>
              {heroSubtitle}
            </p>
            <Link href={`/${storeSlug}/products`}>
              <Button size="lg" style={{ backgroundColor: theme?.accentColor }}>
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        ) : (
          /* gradient (default) */
          <div className={cn('p-12 md:p-20 text-center', themeConfig.cardBg)}>
            <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
              <h1 className={cn('text-4xl md:text-6xl font-bold', themeConfig.text)}>
                {heroTitle}
              </h1>
              <p className={cn('text-lg md:text-xl', themeConfig.textMuted)}>
                {heroSubtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href={`/${storeSlug}/products`}>
                  <Button size="lg" style={{ backgroundColor: theme?.accentColor }}>
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </div>
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                background: `linear-gradient(135deg, ${theme?.accentColor || '#8b5cf6'}33, transparent)`,
              }}
            />
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className={cn('text-3xl font-bold flex items-center space-x-2', themeConfig.text)}>
              <Star className="h-8 w-8" style={{ color: theme?.accentColor }} />
              <span>Featured Products</span>
            </h2>
            <p className={cn('mt-2', themeConfig.textMuted)}>
              Check out our handpicked selection of amazing products
            </p>
          </div>
          <Link href={`/${storeSlug}/products`}>
            <Button variant="ghost">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {featuredProducts.length === 0 ? (
          <div className="empty-state py-12">
            <Star className="empty-state-icon" />
            <p className="text-sm text-zinc-500">No featured products yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                storeSlug={storeSlug}
              />
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="space-y-8">
          <h2 className={cn('text-3xl font-bold', themeConfig.text)}>Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/${storeSlug}/products?category=${category.slug}`}
              >
                <div className={cn(
                  'p-6 text-center rounded-xl transition-all cursor-pointer group',
                  themeConfig.cardBg,
                )}>
                  <div
                    className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center transition-colors"
                    style={{ backgroundColor: `${theme?.accentColor || '#8b5cf6'}1a` }}
                  >
                    <span className="text-2xl">📦</span>
                  </div>
                  <h3 className={cn(
                    'font-semibold transition-colors',
                    themeConfig.text,
                  )}>
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
