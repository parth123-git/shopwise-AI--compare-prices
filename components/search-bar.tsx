'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Camera, Mic, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  size?: 'default' | 'large';
  showSuggestions?: boolean;
  className?: string;
  defaultValue?: string;
}

const suggestions = [
  'iPhone 15 Pro Max',
  'Sony WH-1000XM5',
  'MacBook Pro M3',
  'Nike Air Jordan',
  'Samsung S24 Ultra',
];

export function SearchBar({
  size = 'default',
  showSuggestions = false,
  className,
  defaultValue = '',
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    router.push(`/search?q=${encodeURIComponent(suggestion)}`);
  };

  return (
    <div className={cn('w-full', className)}>
      <form onSubmit={handleSearch}>
        <div
          className={cn(
            'relative flex items-center gap-2 rounded-xl border bg-card shadow-sm transition-all',
            isFocused && 'ring-2 ring-primary/20 border-primary',
            size === 'large' ? 'p-2' : 'p-1'
          )}
        >
          <div className="flex flex-1 items-center">
            <Search
              className={cn(
                'shrink-0 text-muted-foreground',
                size === 'large' ? 'ml-4 h-6 w-6' : 'ml-3 h-5 w-5'
              )}
            />
            <Input
              type="search"
              placeholder="Search for products, brands, categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              className={cn(
                'flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0',
                size === 'large' ? 'h-12 text-lg' : 'h-10'
              )}
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="hidden h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground sm:flex"
              title="Voice search"
            >
              <Mic className="h-5 w-5" />
              <span className="sr-only">Voice search</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="hidden h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground sm:flex"
              title="Image search"
            >
              <Camera className="h-5 w-5" />
              <span className="sr-only">Image search</span>
            </Button>
            <Button
              type="submit"
              className={cn(
                'shrink-0 gap-2',
                size === 'large' ? 'h-11 px-6' : 'h-9 px-4'
              )}
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
              <ArrowRight className="h-4 w-4 sm:hidden" />
            </Button>
          </div>
        </div>
      </form>

      {/* Suggestions */}
      {showSuggestions && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-muted-foreground">Popular:</span>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              className="rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
