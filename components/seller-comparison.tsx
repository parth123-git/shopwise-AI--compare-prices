'use client';

import { ExternalLink, Star, Truck, Check, X, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice, calculateDiscount, type Seller } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

interface SellerComparisonProps {
  sellers: Seller[];
  className?: string;
}

export function SellerComparison({ sellers, className }: SellerComparisonProps) {
  // Sort sellers by price (lowest first)
  const sortedSellers = [...sellers].sort((a, b) => a.price - b.price);
  const lowestPrice = sortedSellers[0]?.price || 0;

  return (
    <div className={cn('space-y-3', className)}>
      {sortedSellers.map((seller, index) => {
        const discount = calculateDiscount(seller.originalPrice, seller.price);
        const isBestPrice = seller.price === lowestPrice;
        const totalPrice = seller.price + seller.deliveryFee;

        return (
          <Card
            key={seller.id}
            className={cn(
              'relative overflow-hidden transition-all',
              isBestPrice && 'ring-2 ring-primary'
            )}
          >
            {isBestPrice && (
              <div className="absolute left-0 top-0 flex items-center gap-1 rounded-br-lg bg-primary px-3 py-1">
                <Crown className="h-3 w-3 text-primary-foreground" />
                <span className="text-xs font-medium text-primary-foreground">
                  Best Price
                </span>
              </div>
            )}

            <CardContent className={cn('p-4', isBestPrice && 'pt-8')}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Seller Info */}
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-lg font-bold text-foreground">
                    {seller.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-foreground">
                        {seller.name}
                      </h4>
                      <div className="flex items-center gap-0.5 rounded bg-primary/10 px-1.5 py-0.5">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <span className="text-xs font-medium text-primary">
                          {seller.rating}
                        </span>
                      </div>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Truck className="h-3.5 w-3.5" />
                        <span>
                          {seller.deliveryDays === 1
                            ? 'Tomorrow'
                            : `${seller.deliveryDays} days`}
                        </span>
                      </div>
                      {seller.deliveryFee === 0 ? (
                        <Badge variant="secondary" className="text-xs">
                          Free Delivery
                        </Badge>
                      ) : (
                        <span>+{formatPrice(seller.deliveryFee)} delivery</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="text-right">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-foreground">
                        {formatPrice(seller.price)}
                      </span>
                      {discount > 0 && (
                        <Badge variant="outline" className="text-xs text-primary">
                          {discount}% off
                        </Badge>
                      )}
                    </div>
                    {seller.originalPrice > seller.price && (
                      <p className="text-sm text-muted-foreground line-through">
                        {formatPrice(seller.originalPrice)}
                      </p>
                    )}
                    {seller.deliveryFee > 0 && (
                      <p className="text-xs text-muted-foreground">
                        Total: {formatPrice(totalPrice)}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    {seller.inStock ? (
                      <Button asChild className="gap-2">
                        <a
                          href={seller.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Buy Now
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    ) : (
                      <Button variant="secondary" disabled>
                        Out of Stock
                      </Button>
                    )}
                    <div className="flex items-center justify-center gap-1 text-xs">
                      {seller.inStock ? (
                        <>
                          <Check className="h-3 w-3 text-green-600" />
                          <span className="text-green-600">In Stock</span>
                        </>
                      ) : (
                        <>
                          <X className="h-3 w-3 text-destructive" />
                          <span className="text-destructive">Unavailable</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
