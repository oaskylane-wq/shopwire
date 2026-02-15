import Link from 'next/link';
import type { Store } from '@/types';

interface StorefrontFooterProps {
  store: Store;
}

export function StorefrontFooter({ store }: StorefrontFooterProps) {
  return (
    <footer className="glass-card rounded-none border-l-0 border-r-0 border-b-0 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Store Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-zinc-100">{store.name}</h3>
            <p className="text-sm text-zinc-500">
              {store.description || 'Your trusted online store'}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-zinc-100">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${store.slug}/products`} className="text-sm text-zinc-500 hover:text-zinc-100">
                  All Products
                </Link>
              </li>
              <li>
                <Link href={`/${store.slug}/cart`} className="text-sm text-zinc-500 hover:text-zinc-100">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-zinc-100">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${store.slug}/contact`} className="text-sm text-zinc-500 hover:text-zinc-100">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href={`/${store.slug}/faq`} className="text-sm text-zinc-500 hover:text-zinc-100">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-zinc-100">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${store.slug}/privacy`} className="text-sm text-zinc-500 hover:text-zinc-100">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href={`/${store.slug}/terms`} className="text-sm text-zinc-500 hover:text-zinc-100">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800 text-center">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} {store.name}. All rights reserved.
          </p>
          <p className="text-xs text-zinc-600 mt-2">
            Powered by <span className="text-violet-500 font-medium">Shopwire</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
