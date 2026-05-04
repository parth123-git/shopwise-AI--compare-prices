'use client';

import Link from 'next/link';
import {
  Smartphone,
  Shirt,
  Home,
  Sparkles,
  Dumbbell,
  BookOpen,
  Gamepad2,
  ShoppingBasket,
} from 'lucide-react';
import { categories } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  Shirt,
  Home,
  Sparkles,
  Dumbbell,
  BookOpen,
  Gamepad2,
  ShoppingBasket,
};

interface CategoryGridProps {
  className?: string;
}

export function CategoryGrid({ className }: CategoryGridProps) {
  return (
    <div className={cn('grid grid-cols-4 gap-4 sm:grid-cols-8', className)}>
      {categories.map((category) => {
        const Icon = iconMap[category.icon] || Smartphone;
        return (
          <Link
            key={category.id}
            href={`/search?category=${category.id}`}
            className="group flex flex-col items-center gap-2 rounded-xl p-3 transition-colors hover:bg-secondary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <span className="text-center text-xs font-medium text-muted-foreground group-hover:text-foreground">
              {category.name}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
