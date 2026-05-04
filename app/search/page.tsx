'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useMemo, Suspense } from 'react';
import { SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SearchBar } from '@/components/search-bar';
import { ProductCard } from '@/components/product-card';
import {
  mockProducts,
  searchProducts,
  getProductsByCategory,
  categories,
  sellers,
} from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type SortOption = 'relevance' | 'price-low' | 'price-high' | 'rating' | 'newest';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';

  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [selectedSellers, setSelectedSellers] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);

  // Get products based on search query or category
  const baseProducts = useMemo(() => {
    if (query) {
      return searchProducts(query);
    }
    if (categoryParam) {
      return getProductsByCategory(categoryParam);
    }
    return mockProducts;
  }, [query, categoryParam]);

  // Apply filters and sorting
  const filteredProducts = useMemo(() => {
    let products = [...baseProducts];

    // Filter by price range
    products = products.filter(
      (p) => p.lowestPrice >= priceRange[0] && p.lowestPrice <= priceRange[1]
    );

    // Filter by selected sellers
    if (selectedSellers.length > 0) {
      products = products.filter((p) =>
        p.sellers.some((s) => selectedSellers.includes(s.id))
      );
    }

    // Filter by minimum rating
    if (minRating > 0) {
      products = products.filter((p) => p.rating >= minRating);
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.lowestPrice - b.lowestPrice);
        break;
      case 'price-high':
        products.sort((a, b) => b.lowestPrice - a.lowestPrice);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        products.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        // relevance - keep original order
        break;
    }

    return products;
  }, [baseProducts, priceRange, selectedSellers, minRating, sortBy]);

  const toggleSeller = (sellerId: string) => {
    setSelectedSellers((prev) =>
      prev.includes(sellerId)
        ? prev.filter((id) => id !== sellerId)
        : [...prev, sellerId]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 200000]);
    setSelectedSellers([]);
    setMinRating(0);
  };

  const hasActiveFilters =
    priceRange[0] > 0 ||
    priceRange[1] < 200000 ||
    selectedSellers.length > 0 ||
    minRating > 0;

  const currentCategory = categories.find((c) => c.id === categoryParam);

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h4 className="mb-4 font-medium text-foreground">Price Range</h4>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={200000}
          step={1000}
          className="mb-2"
        />
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Rs.{priceRange[0].toLocaleString()}</span>
          <span>Rs.{priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Sellers */}
      <div>
        <h4 className="mb-4 font-medium text-foreground">Sellers</h4>
        <div className="space-y-3">
          {sellers.map((seller) => (
            <div key={seller.id} className="flex items-center gap-2">
              <Checkbox
                id={seller.id}
                checked={selectedSellers.includes(seller.id)}
                onCheckedChange={() => toggleSeller(seller.id)}
              />
              <Label htmlFor={seller.id} className="cursor-pointer text-sm">
                {seller.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="mb-4 font-medium text-foreground">Minimum Rating</h4>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-2">
              <Checkbox
                id={`rating-${rating}`}
                checked={minRating === rating}
                onCheckedChange={() =>
                  setMinRating(minRating === rating ? 0 : rating)
                }
              />
              <Label
                htmlFor={`rating-${rating}`}
                className="cursor-pointer text-sm"
              >
                {rating}+ Stars
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          className="w-full"
          onClick={clearFilters}
        >
          <X className="mr-2 h-4 w-4" />
          Clear Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Search Header */}
        <div className="border-b bg-card">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <SearchBar defaultValue={query} />
            {(query || categoryParam) && (
              <div className="mt-4 flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {filteredProducts.length} results
                  {query && <> for &quot;{query}&quot;</>}
                  {currentCategory && <> in {currentCategory.name}</>}
                </span>
                {hasActiveFilters && (
                  <Badge variant="secondary" className="gap-1">
                    Filters applied
                    <button onClick={clearFilters}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {/* Desktop Filters Sidebar */}
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-20 rounded-xl border bg-card p-6">
                <h3 className="mb-4 font-semibold text-foreground">Filters</h3>
                <FilterContent />
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {/* Mobile Filters */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="gap-2 lg:hidden">
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                        {hasActiveFilters && (
                          <Badge className="ml-1 h-5 w-5 rounded-full p-0">
                            !
                          </Badge>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>

                  {/* Sort */}
                  <Select
                    value={sortBy}
                    onValueChange={(value) => setSortBy(value as SortOption)}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Relevance</SelectItem>
                      <SelectItem value="price-low">
                        Price: Low to High
                      </SelectItem>
                      <SelectItem value="price-high">
                        Price: High to Low
                      </SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="newest">Most Reviews</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* View Mode */}
                <div className="hidden items-center gap-1 rounded-lg border p-1 sm:flex">
                  <Button
                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                    size="icon-sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3X3 className="h-4 w-4" />
                    <span className="sr-only">Grid view</span>
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                    size="icon-sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                    <span className="sr-only">List view</span>
                  </Button>
                </div>
              </div>

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div
                  className={cn(
                    'grid gap-6',
                    viewMode === 'grid'
                      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                      : 'grid-cols-1'
                  )}
                >
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center">
                  <h3 className="text-lg font-semibold text-foreground">
                    No products found
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Try adjusting your search or filters
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
