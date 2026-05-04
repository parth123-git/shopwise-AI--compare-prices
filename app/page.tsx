import Link from 'next/link';
import { ArrowRight, Shield, Zap, TrendingDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SearchBar } from '@/components/search-bar';
import { CategoryGrid } from '@/components/category-grid';
import { ProductCard } from '@/components/product-card';
import { mockProducts } from '@/lib/mock-data';

const features = [
  {
    icon: TrendingDown,
    title: 'Best Prices',
    description: 'Compare prices across 50+ online stores to find the lowest price for any product.',
  },
  {
    icon: Zap,
    title: 'AI-Powered Search',
    description: 'Our smart AI understands what you are looking for, even with vague queries.',
  },
  {
    icon: Shield,
    title: 'Trusted Sellers',
    description: 'We only show verified sellers with ratings and reviews you can trust.',
  },
];

const stats = [
  { value: '50+', label: 'Online Stores' },
  { value: '1M+', label: 'Products' },
  { value: '500K+', label: 'Happy Users' },
  { value: '40%', label: 'Avg. Savings' },
];

export default function HomePage() {
  const featuredProducts = mockProducts.slice(0, 4);
  const trendingProducts = mockProducts.slice(4, 8);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 via-background to-background">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">
                  AI-Powered Price Comparison
                </span>
              </div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Find the <span className="text-primary">Best Deals</span> Across the Web
              </h1>
              <p className="mt-6 text-pretty text-lg text-muted-foreground">
                Compare prices from Amazon, Flipkart, and 50+ online stores in seconds. 
                Save money on every purchase with ShopWise AI.
              </p>

              {/* Search Bar */}
              <div className="mt-8">
                <SearchBar size="large" showSuggestions />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="border-t bg-card/50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-bold text-primary sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-lg font-semibold text-foreground">
              Shop by Category
            </h2>
            <CategoryGrid className="mt-8" />
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Featured Deals
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Handpicked products with the best discounts
                </p>
              </div>
              <Button variant="ghost" asChild>
                <Link href="/search" className="gap-2">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-y bg-secondary/30 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground">
                Why Choose ShopWise AI?
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
                We make online shopping smarter, faster, and more affordable
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border bg-card p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Products */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Trending Now
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Most searched products this week
                </p>
              </div>
              <Button variant="ghost" asChild>
                <Link href="/search" className="gap-2">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t bg-primary/5 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Ready to Start Saving?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Join thousands of smart shoppers who save money every day with ShopWise AI.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/search" className="gap-2">
                    <Sparkles className="h-5 w-5" />
                    Start Searching
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/login">Create Account</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
