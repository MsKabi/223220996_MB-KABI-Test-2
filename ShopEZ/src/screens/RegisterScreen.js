import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function RegisterScreen({ navigation }) {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState(null);

  const handleRegister = async () => {
    setError(null);
    if (!email || !password) return setError("Please fill in both fields.");
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      let msg = e.message;
      if (e.code === "auth/email-already-in-use") msg = "Email already in use.";
      if (e.code === "auth/weak-password") msg = "Password should be at least 6 characters.";
      setError(msg);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create an account</Text>
      {error && <Text style={styles.error}>{error}</Text>}
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none"/>
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input}/>
      <Button title="Register" onPress={handleRegister} />
      <Text style={{marginTop:12,textAlign:"center"}}>Already have an account? Log in</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{flex:1,padding:20,justifyContent:"center"},
  title:{fontSize:20,fontWeight:"700",marginBottom:12,textAlign:"center"},
  input:{borderWidth:1,borderColor:"#ddd",padding:10,borderRadius:8,marginBottom:12},
  error:{color:"red",marginBottom:8}
});
