// ─── src/app/storage.ts ───────────────────────────────────────────────────────
// MMKV-backed redux-persist storage adapter.
// MMKV is a C++ key-value store — ~30x faster than AsyncStorage,
// synchronous reads, encrypted, and zero async overhead on app launch.

import { MMKV } from 'react-native-mmkv';
import { Storage } from 'redux-persist';

// Single shared MMKV instance for the entire app.
// Use a unique `id` if you ever need separate encrypted stores per role.
export const mmkv = new MMKV({ id: 'shoecart-store' });

/**
 * redux-persist storage adapter backed by MMKV.
 * Wraps sync MMKV calls in Promises so redux-persist is satisfied.
 */
const storage: Storage = {
  setItem: (key: string, value: string): Promise<void> => {
    mmkv.set(key, value);
    return Promise.resolve();
  },
  getItem: (key: string): Promise<string | null | undefined> => {
    const value = mmkv.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: (key: string): Promise<void> => {
    mmkv.delete(key);
    return Promise.resolve();
  },
};

export default storage;
