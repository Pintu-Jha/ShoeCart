// ─── src/__tests__/helpers/testStore.ts ──────────────────────────────────────
// Creates a fresh, isolated Redux store for each flow test.
// Uses real reducers but NO redux-persist (no storage side-effects in tests).

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import authReducer   from '../../modules/auth/store/authSlice';
import shoesReducer  from '../../modules/admin/store/shoesSlice';
import cartReducer   from '../../modules/shopper/store/cartSlice';
import ordersReducer from '../../modules/shopper/store/ordersSlice';

export const createTestStore = () =>
  configureStore({
    reducer: combineReducers({
      auth:   authReducer,
      shoes:  shoesReducer,
      cart:   cartReducer,
      orders: ordersReducer,
    }),
  });

export type TestStore = ReturnType<typeof createTestStore>;
export type TestState = ReturnType<TestStore['getState']>;
