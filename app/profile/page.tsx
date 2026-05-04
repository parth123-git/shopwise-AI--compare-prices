'use client';

import Link from 'next/link';
import { User, Heart, Bell, Settings, LogOut, ChevronRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useWishlistStore } from '@/lib/wishlist-store';
import { toast } from 'sonner';

const menuItems = [
  {
    icon: Heart,
    label: 'My Wishlist',
    href: '/wishlist',
    description: 'View saved products',
  },
  {
    icon: Bell,
    label: 'Price Alerts',
    href: '#',
    description: 'Manage price notifications',
  },
  {
    icon: Settings,
    label: 'Account Settings',
    href: '#',
    description: 'Update your profile',
  },
];

export default function ProfilePage() {
  const wishlistCount = useWishlistStore((state) => state.items.length);

  const handleLogout = () => {
    toast.info('This is a demo. Logout is not implemented.');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Profile Header */}
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                G
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Guest User</h1>
              <p className="text-muted-foreground">guest@example.com</p>
              <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  {wishlistCount} wishlist items
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-6">
                <p className="text-3xl font-bold text-primary">{wishlistCount}</p>
                <p className="text-sm text-muted-foreground">Saved Items</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-6">
                <p className="text-3xl font-bold text-primary">0</p>
                <p className="text-sm text-muted-foreground">Price Alerts</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-6">
                <p className="text-3xl font-bold text-primary">0</p>
                <p className="text-sm text-muted-foreground">Comparisons</p>
              </CardContent>
            </Card>
          </div>

          {/* Menu Items */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>Manage your account and preferences</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {menuItems.map((item, index) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-secondary/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                      <item.icon className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
              <CardDescription>Customize your experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="price-alerts">Price Drop Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified when prices drop on wishlist items
                  </p>
                </div>
                <Switch id="price-alerts" />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="recommendations">Personalized Recommendations</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive product suggestions based on your activity
                  </p>
                </div>
                <Switch id="recommendations" defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="newsletter">Newsletter</Label>
                  <p className="text-sm text-muted-foreground">
                    Weekly digest of best deals and new features
                  </p>
                </div>
                <Switch id="newsletter" />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button variant="outline" className="flex-1 gap-2" asChild>
              <Link href="/search">
                <ShoppingBag className="h-4 w-4" />
                Continue Shopping
              </Link>
            </Button>
            <Button
              variant="outline"
              className="flex-1 gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>

          {/* Demo Notice */}
          <Card className="mt-8 border-dashed bg-secondary/30">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">Demo Mode</p>
                <p className="text-sm text-muted-foreground">
                  This is a demo profile. Sign in to save your preferences and sync across devices.
                </p>
              </div>
              <Button size="sm" asChild className="ml-auto shrink-0">
                <Link href="/login">Sign In</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
