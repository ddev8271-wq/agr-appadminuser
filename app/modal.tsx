import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function AdminModal() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Admin Panel</ThemedText>

      {/* Dashboard */}
      <Link href="/admin/dashboard" style={styles.link}>
        <ThemedText type="link">Dashboard</ThemedText>
      </Link>

      {/* Products */}
      <Link href="/admin/products" style={styles.link}>
        <ThemedText type="link">Manage Products</ThemedText>
      </Link>

      {/* Orders */}
      <Link href="/admin/orders" style={styles.link}>
        <ThemedText type="link">Manage Orders</ThemedText>
      </Link>

      {/* Drivers */}
      <Link href="/admin/drivers" style={styles.link}>
        <ThemedText type="link">Assign Driver</ThemedText>
      </Link>

      {/* Users */}
      <Link href="/admin/users" style={styles.link}>
        <ThemedText type="link">Users</ThemedText>
      </Link>

      {/* Back to Home */}
      <Link href="/" dismissTo style={styles.homeLink}>
        <ThemedText type="link">Go to Home Screen</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  link: {
    marginTop: 12,
    paddingVertical: 12,
  },

  homeLink: {
    marginTop: 30,
    paddingVertical: 15,
  },
});
