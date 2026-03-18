// C:\Users\Admin\agro-app\app\admin\drivers.tsx

import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AdminDrivers() {
  const [drivers, setDrivers] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const BASE_URL = "http://192.168.1.7:8000";

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/drivers`);
      const data = await res.json();
      setDrivers(data.reverse());
    } catch (err) {
      console.log("Error fetching drivers:", err);
    }
  };

  const addDriver = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    try {
      await fetch(`${BASE_URL}/api/driver/register`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `name=${name}&email=${email}&password=${password}`,
      });

      setName("");
      setEmail("");
      setPassword("");
      fetchDrivers();

      Alert.alert("Success", "Driver added successfully");
    } catch (err) {
      console.log("Error adding driver:", err);
    }
  };

  // Detect screen width for mobile responsiveness
  const screenWidth = Dimensions.get("window").width;
  const isSmallScreen = screenWidth < 768;

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Drivers</Text>
          <Text style={styles.subtitle}>
            Manage all registered delivery drivers
          </Text>
        </View>

        <View style={styles.countBox}>
          <Text style={styles.countNumber}>{drivers.length}</Text>
          <Text style={styles.countLabel}>Drivers</Text>
        </View>
      </View>

      {/* MAIN CONTENT */}
      <View
        style={[
          styles.contentWrapper,
          isSmallScreen && { flexDirection: "column" },
        ]}
      >
        {/* DRIVER LIST */}
        <View
          style={[styles.listSection, isSmallScreen && { marginBottom: 20 }]}
        >
          <Text style={styles.sectionTitle}>Driver List</Text>

          {drivers.map((item) => (
            <View key={item._id} style={styles.card}>
              <View style={styles.leftSection}>
                <View style={styles.avatar}>
                  <Ionicons name="person-outline" size={18} color="#fff" />
                </View>

                <View>
                  <Text style={styles.driverName}>{item.name}</Text>
                  <Text style={styles.driverEmail}>{item.email}</Text>
                </View>
              </View>

              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Active</Text>
              </View>
            </View>
          ))}
        </View>

        {/* ADD DRIVER FORM */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Add New Driver</Text>

          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <TextInput
            placeholder="Email Address"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} onPress={addDriver}>
            <Ionicons name="add-circle-outline" size={18} color="#fff" />
            <Text style={styles.buttonText}>Create Driver</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F3F4F6",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    flexWrap: "wrap",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },

  countBox: {
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  countNumber: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  countLabel: {
    color: "#E5E7EB",
    fontSize: 11,
  },

  contentWrapper: {
    flexDirection: "row",
    gap: 20,
  },

  listSection: {
    flex: 3,
  },

  formSection: {
    flex: 2,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "#111827",
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  driverName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  driverEmail: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },

  statusBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },

  statusText: {
    color: "#166534",
    fontSize: 11,
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#F9FAFB",
  },

  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 8,
    marginTop: 6,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
    fontSize: 14,
  },
});
