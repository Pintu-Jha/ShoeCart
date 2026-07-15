// __mocks__/react-native-mmkv.js
// Jest mock for react-native-mmkv.
// Simulates the MMKV API using a plain in-memory Map so tests run without native code.

const store = new Map();

const mockInstance = {
  set: jest.fn((key, value) => store.set(key, value)),
  getString: jest.fn((key) => store.get(key) ?? undefined),
  getNumber: jest.fn((key) => store.get(key) ?? undefined),
  getBoolean: jest.fn((key) => store.get(key) ?? undefined),
  delete: jest.fn((key) => store.delete(key)),
  clearAll: jest.fn(() => store.clear()),
  contains: jest.fn((key) => store.has(key)),
  getAllKeys: jest.fn(() => Array.from(store.keys())),
  addOnValueChangedListener: jest.fn(() => ({ remove: jest.fn() })),
};

// Reset the in-memory store between tests
beforeEach(() => {
  store.clear();
  jest.clearAllMocks();
});

const MMKV = jest.fn(() => mockInstance);

module.exports = { MMKV, mockInstance };
