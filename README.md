# Shoe Cart App

A React Native application for browsing shoes, managing a cart, and placing orders. Also includes an Admin flow for managing inventory.

## Prerequisites

- Node.js
- Yarn
- CocoaPods (for iOS)
- Xcode (for iOS) or Android Studio (for Android)

## Setup & Run

1. **Install Dependencies**
   ```bash
   yarn install
   ```

2. **Install iOS Pods**
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

3. **Run Android**
   ```bash
   yarn android
   ```

4. **Run iOS**
   ```bash
   yarn ios
   ```

## Note on UI & Styling
The app uses a custom design token system (`src/utils/theme.ts`) with a dark premium aesthetic, avoiding third-party UI libraries like React Native Paper to ensure pixel-perfect control across platforms and prevent layout bugs. All components (buttons, headers, chips) are built from scratch using core React Native components and `react-native-vector-icons`.
