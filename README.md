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

## Note on UI Library
As per the assignment requirements, Material UI was mentioned, which is primarily a web library. I have used **React Native Paper**, which is the standard Material Design library for React Native.
