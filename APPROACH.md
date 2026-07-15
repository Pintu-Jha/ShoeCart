# Approach & Architecture Document

This document explains the technical approach taken to fulfill the ShoeCart requirements, highlights problems faced during development, and outlines potential improvements.

## 🏗 Architecture & Best Practices

1. **Feature-based Folder Structure**
   The application avoids the monolithic "all screens in one folder" approach. Instead, it uses a highly modular feature-based architecture:
   - `src/core/`: Contains globally shared elements (Theme, UI Components, Types).
   - `src/app/`: Contains application-wide configurations (Redux Store, Persistence setup).
   - `src/modules/`: Divided by business domains (`admin`, `shopper`, `auth`).
     - Each module encapsulates its own `navigation`, `screens`, and `store` (Redux slice).
   
   *Benefit*: This ensures code scales cleanly. If a new module is added, its dependencies remain isolated.

2. **State Management & Persistence**
   We utilized **Redux Toolkit** (RTK) for all global state. 
   - `shoesSlice`: Handles inventory.
   - `cartSlice`: Handles temporary cart items.
   - `ordersSlice`: Handles checkout history.
   
   To fulfill the local storage requirement, **Redux Persist** was integrated with `@react-native-async-storage/async-storage`. This saves the entire Redux state transparently, ensuring that a user's cart, the admin's custom-added shoes, and placed orders survive app restarts.

3. **Advanced State Subscriptions**
   Instead of chaining dispatches manually in components (e.g. dispatching checkout, then dispatching stock reduction), we utilized Redux Toolkit's `extraReducers`. The `shoesSlice` actively listens to the `placeOrder` action from `ordersSlice`. When an order is placed, the shoes slice automatically deducts the inventory. 
   
   *Benefit*: Components remain entirely decoupled from complex cross-domain business logic.

4. **Robust Validation & UI Safety**
   Rather than letting the user click invalid buttons, the app conditionally disables UI elements based on state constraints. For example:
   - The Admin "Save" button validates that string fields are non-empty and numerical fields (`price`, `stock`) contain mathematically valid, positive values.
   - In the cart, the increment `+` button automatically disables when the requested quantity meets the available inventory stock.
   - When a shoe's stock drops to 0, it vanishes from the shopper catalog. If a user tries navigating back to an out-of-stock item's detail page, they are auto-redirected safely.

5. **Design System without Heavy Libraries**
   We explicitly opted *not* to use heavy UI component libraries like React Native Paper or Material UI, instead demonstrating proficiency by building a custom responsive UI. We utilized a sleek, dark-themed, glassmorphic aesthetic built purely using `StyleSheet`.

6. **Unit Testing**
   The app is rigorously tested using `Jest` and `@testing-library/react-native`. 
   - Tests cover Redux slice logic (ensuring reducers mutate state correctly).
   - Integration tests cover navigation flows (ensuring Shoppers route to the cart, Admins route to inventory, etc.).

---

## 🛑 Problems Faced & Solutions

1. **React Native MMKV Compatibility with RN 0.86**
   *Problem*: We initially attempted to use `react-native-mmkv` for storage as it offers synchronous, high-performance JSI capabilities. However, due to recent architectural changes in React Native version 0.86 (Bridgeless mode / new architecture requirements), the MMKV library threw JSI initialization errors in the simulator.
   *Solution*: We pivoted to `@react-native-async-storage/async-storage`. It safely integrates with Redux Persist without relying on complex JSI bridges, completely resolving the crash while maintaining local storage requirements.

2. **Jest Native Module Mocking**
   *Problem*: When testing Redux slices wrapped in Redux Persist, Jest threw "Native module cannot be null" errors because Async Storage relies on native device code unavailable in Node.js test environments.
   *Solution*: We implemented a manual mock within `jest.setup.js` for `@react-native-async-storage/async-storage`, guaranteeing our test suite (89 passing tests) runs purely in JavaScript without attempting to invoke native iOS/Android code.

---

## 🔮 Future Improvements

If given more time, I would add the following improvements to make the application production-ready:

1. **Backend Integration (API)**
   Replace Redux-persisted mock data with a real backend database (e.g., Firebase, Supabase, or PostgreSQL via an Express API). Use `RTK Query` or `React Query` for data fetching and caching to eliminate manual loading states.

2. **Proper Authentication**
   The current role-switching mechanic acts as a mockup. Implement JWT-based authentication or Firebase Auth for securing the Admin routes and verifying privileges on a real server.

3. **Search & Filtering**
   Add search capabilities by brand or name, and filtering by available size on the Shopper Catalog screen.

4. **Pagination**
   Implement infinite scrolling for the shoe catalog and past orders lists.

5. **Enhanced Image Handling**
   Currently, adding a shoe image relies on local device URIs. In production, compress images before upload and store them in a cloud bucket (e.g., AWS S3, Cloudinary, Firebase Storage).

6. **Order Status Tracking**
   Add robust statuses like "Processing", "Shipped", and "Delivered" to the user's order history.

7. **Form Validation**
   Integrate Formik and Yup for complex, robust form validation in the Admin flow.

8. **Test Coverage & E2E**
   Expand unit tests for components and add robust end-to-end (E2E) tests using Detox or Maestro to test the app visually on simulators.

9. **Accessibility**
   Perform a thorough accessibility pass for screen readers, voice-over, and color contrast ratios.

10. **Performance Optimization**
    The `CartScreen` currently calculates total price recalculations inside the component body using `.reduce`. With thousands of cart entries, implementing RTK's `createSelector` (reselect) would memoize this calculation to prevent frame drops.

11. **Animations & Micro-interactions**
    Implementing `react-native-reanimated` to add smooth layout transitions when items are added to the cart or when navigating between pages.
