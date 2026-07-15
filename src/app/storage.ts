// ─── src/app/storage.ts ───────────────────────────────────────────────────────
// AsyncStorage-backed redux-persist storage adapter.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Storage } from 'redux-persist';

export const reduxStorage: Storage = {
  setItem: (key: string, value: string) => {
    return AsyncStorage.setItem(key, value);
  },
  getItem: (key: string) => {
    return AsyncStorage.getItem(key);
  },
  removeItem: (key: string) => {
    return AsyncStorage.removeItem(key);
  },
};
