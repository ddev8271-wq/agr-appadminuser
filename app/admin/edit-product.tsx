import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function EditProduct() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const BASE_URL = "http://192.168.1.7:8000";

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/products`);
      const data = await res.json();

      const product = data.find((p: any) => p._id === id);

      if (product) {
        setName(product.name);
        setPrice(product.price_per_kg.toString());
        setQty(product.quantity_kg.toString());
      }
    } catch {
      Alert.alert("Error loading product");
    }
  };

  const updateProduct = async () => {
    try {
      await fetch(`${BASE_URL}/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          price_per_kg: price,
          quantity_kg: qty,
        }),
      });

      Alert.alert("Success", "Product updated");
      router.back();
    } catch {
      Alert.alert("Update failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Product</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Product name"
      />

      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        placeholder="Price per kg"
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        value={qty}
        onChangeText={setQty}
        placeholder="Quantity"
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.btn} onPress={updateProduct}>
        <Text style={{ color: "#fff" }}>Update Product</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },

  btn: {
    backgroundColor: "#16a34a",
    padding: 12,
    alignItems: "center",
    borderRadius: 8,
  },
});
