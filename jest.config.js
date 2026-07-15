/** @type {import('jest').Config} */
module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./jest.setup.js'],

  // Transform ESM node_modules that ship untranspiled source
  transformIgnorePatterns: [
    'node_modules/(?!(' +
      'react-native|' +
      '@react-native|' +
      '@react-navigation|' +
      '@react-native-async-storage/async-storage|' +
      'react-redux|' +
      '@reduxjs/toolkit|' +
      'immer|' +
      'redux-persist|' +
      'react-native-mmkv|' +
      'react-native-linear-gradient|' +
      'react-native-safe-area-context|' +
      'react-native-vector-icons|' +
      'react-native-image-picker' +
    ')/)',
  ],

  // Mock native modules that cannot run in Node
  moduleNameMapper: {
    'react-native-mmkv': '<rootDir>/__mocks__/react-native-mmkv.js',
    'react-native-image-picker': '<rootDir>/__mocks__/react-native-image-picker.js',
    'react-native-linear-gradient': '<rootDir>/__mocks__/react-native-linear-gradient.js',
    'react-native-vector-icons/(.*)': '<rootDir>/__mocks__/react-native-vector-icons.js',
  },

  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/', '/__tests__/helpers/'],
};
