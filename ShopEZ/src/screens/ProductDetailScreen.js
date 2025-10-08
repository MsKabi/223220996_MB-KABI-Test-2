import React, { useState, useContext } from "react";
import { View, Text, Image, Button, StyleSheet, TextInput } from "react-native";
import { database } from "../firebase";
import { ref, get, set, update } from "firebase/database";
import { AuthContext } from "../App";

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const [qty, setQty] = useState("1");
  const { user } = useContext(AuthContext);

  const addToCart = async () => {
    if (!user) return;
    const uid = user.uid;
    const itemRef = ref(database, `carts/${uid}/items/${product.id}`);
    try {
      // check if exists
      const snap = await get(itemRef);
      if (snap.exists()) {
        const existing = snap.val();
        const newQty = Number(existing.quantity || 1) + Number(qty || 1);
        await update(itemRef, { ...existing, quantity: newQty });
      } else {
        await set(itemRef, {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: Number(qty || 1)
        });
      }
      alert("Added to cart");
    } catch (e) {
      alert("Failed to add to cart.");
    }
  };

  return (
    <View style={{flex:1,padding:16}}>
      <Image source={{uri: product.image}} style={{width:200,height:200,alignSelf:"center"}} />
      <Text style={{fontSize:18,fontWeight:"700",marginTop:12}}>{product.title}</Text>
      <Text style={{marginTop:8}}>${product.price.toFixed(2)}</Text>
      <Text style={{marginTop:8}}>{product.description}</Text>
      <TextInput style={{borderWidth:1,marginTop:12,padding:8,borderRadius:8}} keyboardType="number-pad" value={qty} onChangeText={setQty} />
      <View style={{marginTop:12}}>
        <Button title="Add to Cart" onPress={addToCart} />
      </View>
    </View>
  );
}
