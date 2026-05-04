'use client';

import Link from 'next/link';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ProductCard } from '@/components/product-card';
import { useWishlistStore } from '@/lib/wishlist-store';
import { getProductById } from '@/lib/mock-data';
import { toast } from 'sonner';

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();

  const wishlistProducts = items
    .map((item) => getProductById(item.productId))
    .filter(Boolean);

  const handleClearWishlist = () => {
    clearWishlist();
    toast.success('Wishlist cleared');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                My Wishlist
              </h1>
              <p className="mt-1 text-muted-foreground">
                {items.length} {items.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
            {items.length > 0 && (
              <Button
                variant="outline"
                className="gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={handleClearWishlist}
              >
                <Trash2 className="h-4 w-4" />
                Clear All
              </Button>
            )}
          </div>

          {/* Wishlist Items */}
          {wishlistProducts.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlistProducts.map(
                (product) =>
                  product && <ProductCard key={product.id} product={product} />
              )}
            </div>
          ) : (
            <div className="mt-16 flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
                <Heart className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="mt-6 text-xl font-semibold text-foreground">
                Your wishlist is empty
              </h2>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Start adding products you love to your wishlist. Click the heart
                icon on any product to save it here.
              </p>
              <Button asChild className="mt-6 gap-2">
                <Link href="/search">
                  <ShoppingBag className="h-4 w-4" />
                  Start Shopping
                </Link>
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
