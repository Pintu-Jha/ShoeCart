// ─── app/storage.test.ts ─────────────────────────────────────────────────────
// Tests for the AsyncStorage-backed redux-persist storage adapter.

import { reduxStorage as storage } from './storage';

describe('AsyncStorage storage adapter', () => {
  describe('setItem', () => {
    it('stores a value and resolves', async () => {
      await expect(storage.setItem('key1', 'value1')).resolves.toBeUndefined();
    });
  });

  describe('getItem', () => {
    it('returns the value that was previously set', async () => {
      await storage.setItem('myKey', 'myValue');
      const result = await storage.getItem('myKey');
      expect(result).toBe('myValue');
    });

    it('returns null for a key that was never set', async () => {
      const result = await storage.getItem('nonExistentKey');
      expect(result).toBeNull();
    });
  });

  describe('removeItem', () => {
    it('deletes the key so subsequent getItem returns null', async () => {
      await storage.setItem('tempKey', 'tempValue');
      await storage.removeItem('tempKey');
      const result = await storage.getItem('tempKey');
      expect(result).toBeNull();
    });

    it('resolves without error when key does not exist', async () => {
      await expect(storage.removeItem('ghostKey')).resolves.toBeUndefined();
    });
  });

  describe('redux-persist compatibility', () => {
    it('all methods return Promises', () => {
      expect(storage.setItem('x', 'y')).toBeInstanceOf(Promise);
      expect(storage.getItem('x')).toBeInstanceOf(Promise);
      expect(storage.removeItem('x')).toBeInstanceOf(Promise);
    });
  });
});
