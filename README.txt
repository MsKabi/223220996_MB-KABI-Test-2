ShopEZ (Expo + React Native) — Quick start

Requirements:
- Node >= 16, npm or yarn
- Expo CLI: npm install -g expo-cli
- Firebase project with Authentication (Email/Password) and Realtime Database enabled.

Install:
1. git clone <repo> or extract project
2. cd ShopEZ
3. npm install

Firebase setup:
- Create Firebase project at https://console.firebase.google.com/
- Enable Email/Password auth
- Create Realtime Database (in test or locked mode) and add rules: see rules in README
- Copy your Firebase config into `firebase.js` (apiKey, authDomain, databaseURL, etc.)
  (Alternatively use a .env system — for the assignment it's OK to place placeholders and include instructions.)

Run:
- expo start
- Use Android/iOS simulator or Expo Go on your phone.

Screenshots to include:
- Registration/Login screen
- Product List screen (showing categories and a list)
- Product Detail screen (with Add to Cart)
- Cart screen (showing items, quantities and total)

Notes:
- Products are fetched from https://fakestoreapi.com/products
- Cart stored under /carts/{userId}/items in Realtime Database and also cached locally in AsyncStorage key `cart:{userId}` for offline persistence.
