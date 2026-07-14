# Approach and Architecture

## Technology Choices
- **React Native CLI**: Chosen over Expo to demonstrate production-level bare workflow setup.
- **TypeScript**: Used for robust type safety and preventing runtime errors.
- **Redux Toolkit & redux-persist**: Used for global state management and persisting the cart, orders, and inventory (using AsyncStorage).
- **React Native Paper**: Selected as the Material Design equivalent for React Native.
- **React Navigation**: Stack navigators used for routing, separated by Role (Admin vs User).

## Omitted Features & Mocks
- **Authentication**: Real auth is skipped. The app uses a simple Role Select screen that mocks an Admin or User session.
- **Backend & Payment**: The assignment explicitly stated no backend or real payments are needed. The data is entirely local.
- **Image Processing**: Images picked via `react-native-image-picker` are stored as local URIs without compression or cloud upload.
- **Form Validation**: Used basic manual validation for adding a shoe instead of adding heavy dependencies like Formik/Yup.
