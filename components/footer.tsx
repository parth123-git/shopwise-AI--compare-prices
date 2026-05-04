import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <ShoppingBag className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">
                ShopWise<span className="text-primary">AI</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Find the best prices across multiple online stores. Compare, save,
              and shop smart with AI-powered product search.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/search"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Search Products
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  My Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-foreground">Categories</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/search?category=electronics"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/search?category=fashion"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Fashion
                </Link>
              </li>
              <li>
                <Link
                  href="/search?category=home"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Home & Kitchen
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground">Support</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ShopWise AI. All rights reserved.
            We help you find the best deals across the web.
          </p>
        </div>
      </div>
    </footer>
  );
}
