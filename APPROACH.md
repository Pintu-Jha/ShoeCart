# Approach and Architecture

## Technology Choices
- **React Native CLI**: Chosen over Expo to demonstrate production-level bare workflow setup.
- **TypeScript**: Used for robust type safety and preventing runtime errors.
- **Redux Toolkit & redux-persist**: Used for global state management and persisting the cart, orders, and inventory (using AsyncStorage).
- **Custom Design System**: Built a reusable token-based theme (`theme.ts`) and shared UI components instead of using a UI library like React Native Paper, ensuring consistent rendering, premium glassmorphism aesthetics, and avoiding platform-specific layout bugs.
- **React Navigation**: Stack navigators used for routing, separated by Role (Admin vs User).

## Omitted Features & Mocks
- **Authentication**: Real auth is skipped. The app uses a simple Role Select screen that mocks an Admin or User session.
- **Backend & Payment**: The assignment explicitly stated no backend or real payments are needed. The data is entirely local.
- **Image Processing**: Images picked via `react-native-image-picker` are stored as local URIs without compression or cloud upload.
- **Form Validation**: Used basic manual validation for adding a shoe instead of adding heavy dependencies like Formik/Yup.
