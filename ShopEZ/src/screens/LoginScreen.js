import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const nav = useNavigation();

  const handleLogin = async () => {
    setError(null);
    if (!email || !password) return setError("Please fill in both fields.");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      let msg = e.message;
      if (e.code === "auth/user-not-found") msg = "No user found.";
      if (e.code === "auth/wrong-password") msg = "Incorrect password.";
      if (e.code === "auth/invalid-email") msg = "Invalid email.";
      setError(msg);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ShopEZ</Text>
      {error && <Text style={styles.error}>{error}</Text>}
      <TextInput placeholder="Email" keyboardType="email-address" autoCapitalize="none"
        value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} />
      <Button title="Login" onPress={handleLogin} />
      <TouchableOpacity onPress={() => nav.navigate("Register")} style={{marginTop:16}}>
        <Text style={{color:"#0066cc"}}>Don't have an account? Register</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{flex:1,padding:20,justifyContent:"center"},
  title:{fontSize:24,fontWeight:"700",marginBottom:20,textAlign:"center"},
  input:{borderWidth:1,borderColor:"#ddd",padding:10,borderRadius:8,marginBottom:12},
  error:{color:"red",marginBottom:8}
});
