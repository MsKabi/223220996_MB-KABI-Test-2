import React from 'react';
import { ActivityIndicator, View, Text, StyleSheet } from 'react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import AppNavigator from './src/AppNavigator';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDruEAkmG3mfwJ8AjwsKFUa3sv0VXf3YH0",
  authDomain: "shop-ez-69cc9.firebaseapp.com",
  projectId: "shop-ez-69cc9",
  storageBucket: "shop-ez-69cc9.firebasestorage.app",
  messagingSenderId: "382493103997",
  appId: "1:382493103997:web:0c7b17f4363a943240de14",
  measurementId: "G-06MF7TB5RF"
};

initializeApp(firebaseConfig);

function MainApp() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }

  return <AppNavigator user={user} />;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <MainApp />
      </CartProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
