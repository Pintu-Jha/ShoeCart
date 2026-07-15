// ─── modules/admin/store/shoesSlice.ts ───────────────────────────────────────
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Shoe } from '../../../core/types';
import { placeOrder } from '../../shopper/store/ordersSlice';

interface ShoesState {
  items: Shoe[];
}

const initialState: ShoesState = {
  items: [
    { id: '1', brand: 'Nike',   name: 'Air Max 270',  price: 15000, stock: 10, sizes: [8, 9, 10, 11] },
    { id: '2', brand: 'Adidas', name: 'Ultraboost 22', price: 19000, stock: 5, sizes: [7, 8, 9, 10] },
  ],
};

const shoesSlice = createSlice({
  name: 'shoes',
  initialState,
  reducers: {
    addShoe: (state, action: PayloadAction<Shoe>) => {
      state.items.push(action.payload);
    },
    updateShoe: (state, action: PayloadAction<Shoe>) => {
      const idx = state.items.findIndex(s => s.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteShoe: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(s => s.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    // Automatically deduct stock when a shopper places an order
    builder.addCase(placeOrder, (state, action) => {
      action.payload.items.forEach(cartItem => {
        const shoe = state.items.find(s => s.id === cartItem.shoeId);
        if (shoe && shoe.stock !== undefined) {
          shoe.stock = Math.max(0, shoe.stock - cartItem.qty);
        }
      });
    });
  },
});

export const { addShoe, updateShoe, deleteShoe } = shoesSlice.actions;
export default shoesSlice.reducer;
