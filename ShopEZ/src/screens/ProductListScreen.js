import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Button, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../App";

export default function ProductListScreen() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
  const nav = useNavigation();
  const { user, signOut } = useContext(AuthContext);

  useEffect(() => {
    fetchData();
    fetchCategories();
  }, []);

  useEffect(() => {
    nav.setOptions({
      headerRight: () => (
        <View style={{flexDirection:"row"}}>
          <TouchableOpacity style={{marginRight:12}} onPress={() => nav.navigate("Cart")}>
            <Text>Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => signOut()}>
            <Text>Logout</Text>
          </TouchableOpacity>
        </View>
      )
    });
  }, [nav, signOut]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const json = await res.json();
      setProducts(json);
      setAllProducts(json);
      setLoading(false);
    } catch (e) {
      setError("Failed to fetch products.");
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products/categories");
      const json = await res.json();
      setCategories(["all", ...json]);
    } catch (e) {
    }
  };

  const selectCategory = (cat) => {
    setSelectedCategory(cat);
    if (!cat || cat === "all") setProducts(allProducts);
    else setProducts(allProducts.filter(p => p.category === cat));
  };

  if (loading) return <ActivityIndicator style={{flex:1}} size="large" />;
  if (error) return <View style={{flex:1,justifyContent:"center",alignItems:"center"}}><Text>{error}</Text></View>;

  return (
    <View style={{flex:1}}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{padding:8}}>
        {categories.map(cat => (
          <TouchableOpacity key={cat} onPress={() => selectCategory(cat)} style={[styles.catBtn, selectedCategory===cat && styles.catSelected]}>
            <Text>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        data={products}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={{padding:12}}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.card} onPress={() => nav.navigate("ProductDetail", {product: item})}>
            <Image source={{uri: item.image}} style={styles.image} />
            <View style={{flex:1, marginLeft:12}}>
              <Text numberOfLines={2} style={{fontWeight:"600"}}>{item.title}</Text>
              <Text style={{marginTop:6}}>${item.price.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card:{flexDirection:"row",padding:12,backgroundColor:"#fff",borderRadius:8,marginBottom:12,elevation:2,shadowColor:"#000"},
  image:{width:80,height:80,resizeMode:"contain"},
  catBtn:{padding:8,borderRadius:6,borderWidth:1,borderColor:"#ddd",marginRight:8},
  catSelected:{backgroundColor:"#e6f0ff"}
});
