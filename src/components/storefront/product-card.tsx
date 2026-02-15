import Link from 'next/link';
import { ShoppingCart, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  storeSlug: string;
}

export function ProductCard({ product, storeSlug }: ProductCardProps) {
  return (
    <Link href={`/${storeSlug}/products/${product.slug}`}>
      <div className="group glass-card p-4 hover:border-violet-500/50 transition-all cursor-pointer">
        {/* Image */}
        <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-zinc-900">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageIcon className="h-12 w-12 text-zinc-600" />
            </div>
          )}
          {product.isFeatured && (
            <Badge className="absolute top-2 right-2" variant="default">
              Featured
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="font-semibold text-zinc-100 line-clamp-2 group-hover:text-violet-400 transition-colors">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-sm text-zinc-500 line-clamp-2">
              {product.description}
            </p>
          )}
          <div className="flex items-center justify-between pt-2">
            <span className="text-lg font-bold text-zinc-100">
              ${product.basePrice.toFixed(2)}
            </span>
            <Button
              size="icon"
              variant="ghost"
              onClick={(e) => {
                e.preventDefault();
                // TODO: Add to cart
              }}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
