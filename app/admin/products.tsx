// C:\Users\Admin\agro-app\app\admin\products.tsx

import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const BASE_URL = "http://192.168.1.7:8000";
  const router = useRouter();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.log("Error fetching products:", err);
      Alert.alert("Error", "Failed to load products");
    }
  };

  const deleteProduct = async (id: string) => {
    Alert.alert("Delete Product", "Are you sure you want to delete?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await fetch(`${BASE_URL}/api/products/${id}`, {
              method: "DELETE",
            });

            setProducts(products.filter((p) => p._id !== id));
          } catch (err) {
            Alert.alert("Error", "Failed to delete product");
          }
        },
      },
    ]);
  };

  const editProduct = (id: string) => {
    router.push(`/admin/edit-product?id=${id}`);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#eef2f7" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Products</Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 25 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Top Section */}
            <View style={styles.topRow}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price_per_kg}/kg</Text>
            </View>

            {/* Middle Section */}
            <View style={styles.infoRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {item.category || "Uncategorized"}
                </Text>
              </View>

              <Text style={styles.stock}>
                {item.quantity_kg || 0} kg available
              </Text>
            </View>

            {/* Harvest Date */}
            <Text style={styles.date}>
              {item.harvest_date
                ? new Date(item.harvest_date).toDateString()
                : "Harvest date not available"}
            </Text>

            {/* Description */}
            {item.description ? (
              <Text style={styles.description}>{item.description}</Text>
            ) : null}

            {/* ACTION BUTTONS */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => editProduct(item._id)}
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteProduct(item._id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f7",
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  header: {
    marginBottom: 18,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  productName: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1f2937",
  },

  price: {
    fontSize: 15,
    fontWeight: "600",
    color: "#16a34a",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  badge: {
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 12,
    color: "#374151",
    fontWeight: "500",
  },

  stock: {
    fontSize: 13,
    color: "#6b7280",
  },

  date: {
    marginTop: 10,
    fontSize: 12,
    color: "#9ca3af",
  },

  description: {
    marginTop: 12,
    fontSize: 13,
    color: "#4b5563",
    lineHeight: 18,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  editButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  deleteButton: {
    backgroundColor: "#dc2626",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
