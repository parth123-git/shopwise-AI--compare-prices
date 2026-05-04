'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star, ExternalLink, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWishlistStore } from '@/lib/wishlist-store';
import { formatPrice, calculateDiscount, type Product } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, addItem, removeItem } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);
  const bestSeller = product.sellers[0];
  const discount = calculateDiscount(bestSeller.originalPrice, bestSeller.price);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeItem(product.id);
      toast.success('Removed from wishlist');
    } else {
      addItem(product.id);
      toast.success('Added to wishlist');
    }
  };

  return (
    <Card className="group relative overflow-hidden transition-all duration-200 hover:shadow-lg">
      <Link href={`/product/${product.id}`}>
        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            'absolute right-2 top-2 z-10 h-8 w-8 rounded-full bg-card/80 backdrop-blur-sm',
            inWishlist && 'text-red-500'
          )}
          onClick={toggleWishlist}
        >
          <Heart
            className={cn('h-4 w-4', inWishlist && 'fill-current')}
          />
          <span className="sr-only">
            {inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          </span>
        </Button>

        {/* Discount Badge */}
        {discount > 0 && (
          <Badge className="absolute left-2 top-2 z-10 bg-primary text-primary-foreground">
            <TrendingDown className="mr-1 h-3 w-3" />
            {discount}% OFF
          </Badge>
        )}

        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-secondary/30">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>

        <CardContent className="p-4">
          {/* Brand */}
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {product.brand}
          </p>

          {/* Product Name */}
          <h3 className="mt-1 line-clamp-2 text-sm font-medium leading-tight text-foreground">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1">
            <div className="flex items-center gap-0.5 rounded bg-primary/10 px-1.5 py-0.5">
              <Star className="h-3 w-3 fill-primary text-primary" />
              <span className="text-xs font-medium text-primary">
                {product.rating}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">
              {formatPrice(product.lowestPrice)}
            </span>
            {product.lowestPrice < product.highestPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.highestPrice)}
              </span>
            )}
          </div>

          {/* Seller Count */}
          <div className="mt-2 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {product.sellers.length} sellers
            </p>
            <div className="flex items-center gap-1 text-xs text-primary">
              <span>Compare</span>
              <ExternalLink className="h-3 w-3" />
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
