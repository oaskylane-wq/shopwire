'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, ShoppingCart, Image as ImageIcon, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/components/providers/cart-provider';
import type { Product, ProductVariant } from '@/types';

export default function StorefrontProductPage({ params }: { params: Promise<{ storeSlug: string; productId: string }> }) {
  const { storeSlug, productId } = React.use(params);
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product & { variants: ProductVariant[] } | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/storefront/${storeSlug}/products/${productId}`);
        const json = await res.json();
        if (json.data) {
          setProduct(json.data);
          const defaultVariant = json.data.variants?.find((v: ProductVariant) => v.isDefault);
          if (defaultVariant) {
            setSelectedVariant(defaultVariant);
          }
        }
      } catch {
        // Failed to fetch
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [storeSlug, productId]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      variantId: selectedVariant?.id,
      product,
      variant: selectedVariant || undefined,
    });
  };

  const currentPrice = selectedVariant ? selectedVariant.price : product?.basePrice ?? 0;

  if (loading) {
    return (
      <div className="space-y-6">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-16">
        <ImageIcon className="mx-auto h-12 w-12 text-zinc-600 mb-4" />
        <h2 className="text-xl font-semibold text-zinc-100 mb-2">Product Not Found</h2>
        <p className="text-zinc-500 mb-6">This product may no longer be available.</p>
        <Link href={`/${storeSlug}/products`}>
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-zinc-500">
        <Link href={`/${storeSlug}`} className="hover:text-zinc-300 transition-colors">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/${storeSlug}/products`} className="hover:text-zinc-300 transition-colors">
          Products
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-zinc-100">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-zinc-900">
            {product.images.length > 0 ? (
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="object-cover w-full h-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ImageIcon className="h-20 w-20 text-zinc-700" />
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-violet-500' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="object-cover w-full h-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            {product.isFeatured && (
              <Badge variant="default" className="mb-3">Featured</Badge>
            )}
            <h1 className="text-3xl font-bold text-zinc-100">{product.name}</h1>
            <p className="text-3xl font-bold text-violet-400 mt-2">
              ${currentPrice.toFixed(2)}
            </p>
          </div>

          {product.description && (
            <div className="prose prose-invert prose-sm max-w-none">
              <p className="text-zinc-400 leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-zinc-100">Variant</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      selectedVariant?.id === variant.id
                        ? 'bg-violet-500 border-violet-500 text-white'
                        : 'bg-zinc-900 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                    }`}
                  >
                    {variant.name}
                    {variant.stockQty <= 0 && (
                      <span className="ml-1 text-xs opacity-60">(Out of stock)</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-zinc-100">Quantity</p>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-lg font-medium text-zinc-100 w-8 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Add to Cart */}
          <Button
            size="lg"
            className="w-full"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart — ${(currentPrice * quantity).toFixed(2)}
          </Button>

          {/* Categories */}
          {product.categories && product.categories.length > 0 && (
            <div className="pt-4 border-t border-zinc-800">
              <p className="text-sm text-zinc-500">
                Categories:{' '}
                {product.categories.map((cat, i) => (
                  <span key={cat.id}>
                    {i > 0 && ', '}
                    <Link
                      href={`/${storeSlug}/products?category=${cat.slug}`}
                      className="text-violet-400 hover:text-violet-300"
                    >
                      {cat.name}
                    </Link>
                  </span>
                ))}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
