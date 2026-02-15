'use client';

import Link from 'next/link';
import { ShoppingCart, Search, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/components/providers/cart-provider';
import type { Store } from '@/types';

interface StorefrontHeaderProps {
  store: Store;
}

export function StorefrontHeader({ store }: StorefrontHeaderProps) {
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full glass-card rounded-none border-l-0 border-r-0 border-t-0">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${store.slug}`} className="flex items-center space-x-3">
            {store.logo ? (
              <img
                src={store.logo}
                alt={store.name}
                className="w-10 h-10 rounded-lg object-cover"
              />
            ) : (
              <div className="w-10 h-10 bg-violet-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {store.name.charAt(0)}
                </span>
              </div>
            )}
            <span className="text-xl font-bold text-zinc-100">{store.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href={`/${store.slug}`} className="text-zinc-400 hover:text-zinc-100 transition-colors">
              Home
            </Link>
            <Link href={`/${store.slug}/products`} className="text-zinc-400 hover:text-zinc-100 transition-colors">
              Products
            </Link>
            <Link href={`/${store.slug}/about`} className="text-zinc-400 hover:text-zinc-100 transition-colors">
              About
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Link href={`/${store.slug}/account`}>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Link href={`/${store.slug}/cart`}>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cart.items.length > 0 && (
                  <Badge
                    variant="default"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  >
                    {cart.items.length}
                  </Badge>
                )}
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
