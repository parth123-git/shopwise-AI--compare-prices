'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useState } from 'react';
import {
  Heart,
  Share2,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
  TrendingDown,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SellerComparison } from '@/components/seller-comparison';
import { ProductCard } from '@/components/product-card';
import { useWishlistStore } from '@/lib/wishlist-store';
import {
  getProductById,
  formatPrice,
  calculateDiscount,
  mockProducts,
} from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const product = getProductById(id);

  const [selectedImage, setSelectedImage] = useState(0);
  const { isInWishlist, addItem, removeItem } = useWishlistStore();

  if (!product) {
    notFound();
  }

  const inWishlist = isInWishlist(product.id);
  const bestSeller = product.sellers[0];
  const discount = calculateDiscount(bestSeller.originalPrice, bestSeller.price);
  const savings = bestSeller.originalPrice - bestSeller.price;

  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const toggleWishlist = () => {
    if (inWishlist) {
      removeItem(product.id);
      toast.success('Removed from wishlist');
    } else {
      addItem(product.id);
      toast.success('Added to wishlist');
    }
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: product.name,
        text: `Check out ${product.name} - ${formatPrice(product.lowestPrice)}`,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              href="/search"
              className="flex items-center gap-1 hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Link>
          </nav>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-xl border bg-secondary/30">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />

                {/* Navigation Arrows */}
                {product.images.length > 1 && (
                  <>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="sr-only">Previous image</span>
                    </Button>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-4 w-4" />
                      <span className="sr-only">Next image</span>
                    </Button>
                  </>
                )}

                {/* Discount Badge */}
                {discount > 0 && (
                  <Badge className="absolute left-4 top-4 bg-primary text-primary-foreground">
                    <TrendingDown className="mr-1 h-3 w-3" />
                    {discount}% OFF
                  </Badge>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={cn(
                        'relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border transition-all',
                        selectedImage === index
                          ? 'ring-2 ring-primary'
                          : 'opacity-70 hover:opacity-100'
                      )}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} - Image ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Brand & Title */}
              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                  {product.brand}
                </p>
                <h1 className="mt-2 text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex items-center gap-1 rounded-lg bg-primary/10 px-2 py-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="font-semibold text-primary">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.reviewCount.toLocaleString()} reviews
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="rounded-xl border bg-card p-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-foreground">
                    {formatPrice(product.lowestPrice)}
                  </span>
                  {product.lowestPrice < product.highestPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      {formatPrice(product.highestPrice)}
                    </span>
                  )}
                </div>
                {savings > 0 && (
                  <p className="mt-1 text-sm text-primary">
                    You save {formatPrice(savings)} ({discount}% off)
                  </p>
                )}
                <p className="mt-2 text-sm text-muted-foreground">
                  Lowest price from {product.sellers.length} sellers
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className={cn(
                    'flex-1 gap-2',
                    inWishlist && 'bg-red-50 text-red-600 hover:bg-red-100'
                  )}
                  onClick={toggleWishlist}
                >
                  <Heart
                    className={cn('h-4 w-4', inWishlist && 'fill-current')}
                  />
                  {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                </Button>
                <Button variant="outline" size="icon" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                  <span className="sr-only">Share</span>
                </Button>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="font-semibold text-foreground">Key Features</h3>
                <ul className="mt-3 space-y-2">
                  {product.features.slice(0, 4).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <Tabs defaultValue="sellers" className="mt-12">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="sellers">
                Compare Prices ({product.sellers.length})
              </TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="description">Description</TabsTrigger>
            </TabsList>

            <TabsContent value="sellers" className="mt-6">
              <SellerComparison sellers={product.sellers} />
            </TabsContent>

            <TabsContent value="specs" className="mt-6">
              <div className="rounded-xl border bg-card">
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specifications).map(
                      ([key, value], index) => (
                        <tr
                          key={key}
                          className={cn(index !== 0 && 'border-t')}
                        >
                          <td className="px-4 py-3 text-sm font-medium text-muted-foreground">
                            {key}
                          </td>
                          <td className="px-4 py-3 text-sm text-foreground">
                            {value}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="description" className="mt-6">
              <div className="prose prose-sm max-w-none rounded-xl border bg-card p-6 text-muted-foreground">
                <p>{product.description}</p>
                <h4 className="mt-6 font-semibold text-foreground">
                  All Features
                </h4>
                <ul>
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </Tabs>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-foreground">
                Related Products
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
