// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDruEAkmG3mfwJ8AjwsKFUa3sv0VXf3YH0",
  authDomain: "shop-ez-69cc9.firebaseapp.com",
  projectId: "shop-ez-69cc9",
  storageBucket: "shop-ez-69cc9.firebasestorage.app",
  messagingSenderId: "382493103997",
  appId: "1:382493103997:web:0c7b17f4363a943240de14",
  measurementId: "G-06MF7TB5RF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const database = getDatabase(app);

export { auth, database };