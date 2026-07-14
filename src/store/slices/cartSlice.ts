import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '../../types';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        item => item.shoeId === action.payload.shoeId && item.size === action.payload.size
      );
      if (existingItem) {
        existingItem.qty += action.payload.qty;
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<{ shoeId: string; size: number }>) => {
      state.items = state.items.filter(
        item => !(item.shoeId === action.payload.shoeId && item.size === action.payload.size)
      );
    },
    updateCartItemQty: (state, action: PayloadAction<{ shoeId: string; size: number; qty: number }>) => {
      const existingItem = state.items.find(
        item => item.shoeId === action.payload.shoeId && item.size === action.payload.size
      );
      if (existingItem) {
        existingItem.qty = action.payload.qty;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateCartItemQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
