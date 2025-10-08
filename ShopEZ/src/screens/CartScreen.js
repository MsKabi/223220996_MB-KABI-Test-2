import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, TextInput, Alert } from "react-native";
import { database } from "../firebase";
import { ref, onValue, set, remove, update } from "firebase/database";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "../App";

export default function CartScreen() {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const uid = user.uid;
    const cartRef = ref(database, `carts/${uid}/items`);
    const unsubscribe = onValue(cartRef, (snapshot) => {
      const val = snapshot.val() || {};
      setItems(val);
      persistLocalCart(uid, val);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
      loadLocalCart(uid);
    });

    loadLocalCart(uid);

    return () => unsubscribe();
  }, [user]);

  const persistLocalCart = async (uid, data) => {
    try {
      await AsyncStorage.setItem(`cart:${uid}`, JSON.stringify(data));
    } catch (e) {
      console.error("Failed to persist local cart", e);
    }
  };

  const loadLocalCart = async (uid) => {
    try {
      const raw = await AsyncStorage.getItem(`cart:${uid}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Only set if items is empty (offline fallback)
        if (!items || Object.keys(items).length === 0) {
          setItems(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load local cart", e);
    }
  };

  const changeQty = async (id, q) => {
    if (!user) return;
    const uid = user.uid;
    const itemRef = ref(database, `carts/${uid}/items/${id}`);
    if (q <= 0) {
      await remove(itemRef);
    } else {
      await update(itemRef, { quantity: Number(q) });
    }
  };

  const removeItem = async (id) => {
    if (!user) return;
    const uid = user.uid;
    const itemRef = ref(database, `carts/${uid}/items/${id}`);
    await remove(itemRef);
  };

  const list = Object.values(items || {});
  const total = list.reduce((s, it) => s + (it.price * (it.quantity || 1)), 0);

  return (
    <View style={{flex:1,padding:12}}>
      {list.length === 0 ? <Text>Your cart is empty</Text> :
      <>
        <FlatList data={list} keyExtractor={(i) => String(i.id)}
          renderItem={({item}) => (
            <View style={{flexDirection:"row",padding:8,alignItems:"center"}}>
              <Image source={{uri:item.image}} style={{width:60,height:60}} />
              <View style={{flex:1,marginLeft:12}}>
                <Text numberOfLines={1} style={{fontWeight:"600"}}>{item.title}</Text>
                <Text>${item.price.toFixed(2)} x {item.quantity}</Text>
                <Text>Subtotal: ${(item.price * item.quantity).toFixed(2)}</Text>
                <View style={{flexDirection:"row",marginTop:6}}>
                  <TextInput style={{width:60,borderWidth:1,padding:6}} keyboardType="number-pad" defaultValue={String(item.quantity)} 
                    onEndEditing={(e) => changeQty(item.id, Number(e.nativeEvent.text) || 0)} />
                  <TouchableOpacity onPress={() => removeItem(item.id)} style={{marginLeft:12}}>
                    <Text style={{color:"red"}}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )} />
        <View style={{padding:12,borderTopWidth:1,borderColor:"#eee"}}>
          <Text style={{fontWeight:"700",fontSize:16}}>Total: ${total.toFixed(2)}</Text>
        </View>
      </>}
    </View>
  );
}
