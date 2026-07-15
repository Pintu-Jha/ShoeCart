// ─── src/app/store.ts ────────────────────────────────────────────────────────
// Root Redux store. Imports reducers from each feature module.
// Adding a new role? Register its reducer here.

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER,
} from 'redux-persist';
import mmkvStorage from './storage';

import authReducer   from '../modules/auth/store/authSlice';
import shoesReducer  from '../modules/admin/store/shoesSlice';
import cartReducer   from '../modules/shopper/store/cartSlice';
import ordersReducer from '../modules/shopper/store/ordersSlice';

const persistConfig = {
  key: 'root',
  storage: mmkvStorage,  // MMKV: ~30x faster than AsyncStorage, synchronous C++ reads
};

const rootReducer = combineReducers({
  auth:   authReducer,
  shoes:  shoesReducer,
  cart:   cartReducer,
  orders: ordersReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
