// __mocks__/react-native-image-picker.js
module.exports = {
  launchImageLibrary: jest.fn(() =>
    Promise.resolve({ assets: [{ uri: 'file://test-image.jpg' }] })
  ),
  launchCamera: jest.fn(() =>
    Promise.resolve({ assets: [{ uri: 'file://test-camera.jpg' }] })
  ),
};
