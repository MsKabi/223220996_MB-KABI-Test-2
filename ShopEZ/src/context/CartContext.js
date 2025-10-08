import React, { createContext, useState, useEffect, useContext } from 'react';
import { database } from '../config/firebase';
import { ref, onValue, update, set } from 'firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({});
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const CART_STORAGE_KEY = 'shopez_cart';

  useEffect(() => {
    loadCartFromStorage();
  }, []);

  useEffect(() => {
    if (user) {
      syncCartWithFirebase();
    } else {
      setCart({});
    }
  }, [user]);

  const loadCartFromStorage = async () => {
    try {
      const storedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
    }
  };

  const saveCartToStorage = async (cartData) => {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartData));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  };

  const syncCartWithFirebase = () => {
    if (!user) return;

    const cartRef = ref(database, `carts/${user.uid}/items`);
    
    const unsubscribe = onValue(cartRef, (snapshot) => {
      const firebaseCart = snapshot.val() || {};
      setCart(firebaseCart);
      saveCartToStorage(firebaseCart);
    });

    return unsubscribe;
  };

  const updateFirebaseCart = async (updatedCart) => {
    if (!user) return;

    try {
      const cartRef = ref(database, `carts/${user.uid}/items`);
      await update(cartRef, updatedCart);
    } catch (error) {
      console.error('Error updating Firebase cart:', error);
      throw error;
    }
  };

  const addToCart = async (product) => {
    const productId = product.id.toString();
    const updatedCart = { ...cart };

    if (updatedCart[productId]) {
      updatedCart[productId].quantity += 1;
    } else {
      updatedCart[productId] = {
        ...product,
        quantity: 1,
        addedAt: Date.now()
      };
    }

    setCart(updatedCart);
    saveCartToStorage(updatedCart);

    if (user) {
      await updateFirebaseCart(updatedCart);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    const updatedCart = { ...cart };

    if (newQuantity <= 0) {
      delete updatedCart[productId];
    } else {
      updatedCart[productId].quantity = newQuantity;
    }

    setCart(updatedCart);
    saveCartToStorage(updatedCart);

    if (user) {
      await updateFirebaseCart(updatedCart);
    }
  };

  const removeFromCart = async (productId) => {
    const updatedCart = { ...cart };
    delete updatedCart[productId];

    setCart(updatedCart);
    saveCartToStorage(updatedCart);

    if (user) {
      await updateFirebaseCart(updatedCart);
    }
  };

  const clearCart = async () => {
    setCart({});
    saveCartToStorage({});

    if (user) {
      await updateFirebaseCart({});
    }
  };

  const getCartItems = () => {
    return Object.values(cart).sort((a, b) => b.addedAt - a.addedAt);
  };

  const getTotalPrice = () => {
    return getCartItems().reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  const getTotalItems = () => {
    return getCartItems().reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartItems,
    getTotalPrice,
    getTotalItems,
    loading
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};