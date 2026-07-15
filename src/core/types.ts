// ─── src/core/types.ts ────────────────────────────────────────────────────────
// Global shared types used across all modules.
// No module-specific logic should live here.

export type Role = 'Admin' | 'User' | null;

export interface Shoe {
  id: string;
  brand: string;
  name: string;
  price: number;
  stock: number;
  sizes: number[];
  imageUri?: string;
}

export interface CartItem {
  shoeId: string;
  size: number;
  qty: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
}
