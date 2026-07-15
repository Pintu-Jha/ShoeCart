// ─── modules/shopper/store/cartSlice.ts ──────────────────────────────────────
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '../../../core/types';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find(
        i => i.shoeId === action.payload.shoeId && i.size === action.payload.size,
      );
      if (existing) {
        existing.qty += action.payload.qty;
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<{ shoeId: string; size: number }>) => {
      state.items = state.items.filter(
        i => !(i.shoeId === action.payload.shoeId && i.size === action.payload.size),
      );
    },
    updateCartItemQty: (
      state,
      action: PayloadAction<{ shoeId: string; size: number; qty: number }>,
    ) => {
      const existing = state.items.find(
        i => i.shoeId === action.payload.shoeId && i.size === action.payload.size,
      );
      if (existing) existing.qty = action.payload.qty;
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateCartItemQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
