// ─── modules/shopper/store/ordersSlice.ts ────────────────────────────────────
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '../../../core/types';

interface OrdersState {
  items: Order[];
}

const initialState: OrdersState = { items: [] };

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: (state, action: PayloadAction<Order>) => {
      state.items.push(action.payload);
    },
  },
});

export const { placeOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
