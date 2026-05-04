'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistItem {
  productId: string;
  addedAt: Date;
}

interface WishlistStore {
  items: WishlistItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (productId: string) => {
        const items = get().items;
        if (!items.find((item) => item.productId === productId)) {
          set({ items: [...items, { productId, addedAt: new Date() }] });
        }
      },
      removeItem: (productId: string) => {
        set({ items: get().items.filter((item) => item.productId !== productId) });
      },
      isInWishlist: (productId: string) => {
        return get().items.some((item) => item.productId === productId);
      },
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'shopwise-wishlist',
    }
  )
);
