# ShoeCart

ShoeCart is a premium React Native e-commerce application demonstrating modern mobile development practices. It provides distinct experiences for Shoppers (viewing catalogs, managing carts, placing orders) and Admins (managing inventory, adding/editing shoes).

## 📱 Features

- **Role-based Authentication**: Start as an `Admin` or `Shopper` to explore the respective flows.
- **Admin Inventory Management**: Create, edit, and delete shoes. Set brands, names, available sizes, dynamic stock limits, and attach images from the device gallery.
- **Shopper Experience**: Browse available stock, view detailed shoe configurations, add specific sizes to cart, and handle stock limits (auto-disabling items when out of stock).
- **Persistent Storage**: Cart and inventory states are locally persisted using Redux Persist and Async Storage.
- **Modern Premium UI**: Built with a sleek, dark-themed glassmorphic design language. No pre-built UI library templates were used—all components are custom-styled via StyleSheet.
- **Robust State Management**: Built entirely with Redux Toolkit (Slices, extraReducers) and React hooks.

---

## 🛠 Tech Stack

- **Framework**: React Native (CLI)
- **Language**: TypeScript
- **State Management**: Redux Toolkit & React-Redux
- **Persistence**: Redux Persist & `@react-native-async-storage/async-storage`
- **Navigation**: React Navigation (Native Stack)
- **Icons**: `react-native-vector-icons`
- **Images**: `react-native-image-picker` & `react-native-linear-gradient`
- **Testing**: Jest & React Native Testing Library (89 passing tests)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Yarn
- Ruby & CocoaPods (for iOS)
- Xcode (for iOS simulator) / Android Studio (for Android emulator)

### 1. Installation

Clone the repository and install the dependencies:
```bash
# Install Node modules
yarn install

# Install iOS dependencies
cd ios
pod install
cd ..
```

### 2. Running the App

Start the Metro bundler:
```bash
yarn start
```

Run on iOS:
```bash
yarn ios
```

Run on Android:
```bash
yarn android
```

### 3. Running Tests
The project features an extensive suite of unit and integration tests covering Redux slices and React Navigation flows.
```bash
yarn test
```

---

## 📸 Demo & Screenshots

Once running, simply click on the **Shopper** or **Admin** button on the welcome screen to toggle between experiences. 
- Try placing an order as a Shopper until an item runs out of stock.
- Log out (top-left icon) and log in as an Admin to add more stock to the item. 

## 📄 Approach & Improvements
For details regarding architecture decisions, constraints faced, and potential future improvements, please see the [APPROACH.md](./APPROACH.md) file.
