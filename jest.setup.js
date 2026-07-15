let mockCache: Record<string, string> = {};

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn((key: string, value: string) => {
    mockCache[key] = value;
    return Promise.resolve();
  }),
  getItem: jest.fn((key: string) => {
    return Promise.resolve(mockCache[key] || null);
  }),
  removeItem: jest.fn((key: string) => {
    delete mockCache[key];
    return Promise.resolve();
  }),
  clear: jest.fn(() => {
    mockCache = {};
    return Promise.resolve();
  }),
  getAllKeys: jest.fn(() => Promise.resolve(Object.keys(mockCache))),
}));
