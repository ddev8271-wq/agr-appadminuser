import { Picker } from "@react-native-picker/picker";
import React, { useEffect, useState } from "react";
import { API_URL } from "../../config/api";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<any>({});

  useEffect(() => {
    fetchOrders();
    fetchDrivers();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/api/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.log("Error fetching orders:", error);
    }
  };

  const fetchDrivers = async () => {
    try {
      const res = await fetch(`${API_URL}/api/drivers`);
      const data = await res.json();
      setDrivers(data);
    } catch (error) {
      console.log("Error fetching drivers:", error);
    }
  };

  const assignDriver = async (orderId: string) => {
    const driverId = selectedDriver[orderId];

    if (!driverId) {
      alert("Please select a driver first");
      return;
    }

    try {
      await fetch(`${API_URL}/api/orders/${orderId}/assign-driver`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ driver_id: driverId }),
      });

      alert("Driver Assigned Successfully ✅");
      fetchOrders();
    } catch (error) {
      console.log("Error assigning driver:", error);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Delivered":
        return styles.delivered;
      case "Out for Delivery":
        return styles.outForDelivery;
      default:
        return styles.pending;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Orders</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingBottom: 60 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.orderId}>#{item._id}</Text>
                <Text style={styles.amount}>₹ {item.total_amount}</Text>
              </View>

              <View style={[styles.statusBadge, getStatusStyle(item.status)]}>
                <Text style={styles.statusText}>
                  {item.status || "Pending"}
                </Text>
              </View>
            </View>

            <View style={styles.separator} />

            {/* Customer */}
            {item.delivery_details && (
              <View style={styles.section}>
                <Text style={styles.label}>Customer</Text>
                <Text style={styles.value}>{item.delivery_details.name}</Text>
                <Text style={styles.subValue}>
                  {item.delivery_details.address}
                </Text>
                <Text style={styles.subValue}>
                  Pincode: {item.delivery_details.pincode}
                </Text>
              </View>
            )}

            {/* Products */}
            {item.items && (
              <View style={styles.section}>
                <Text style={styles.label}>Items</Text>
                {item.items.map((product: any, index: number) => (
                  <View key={index} style={styles.productRow}>
                    <Text style={styles.value}>{product.name}</Text>
                    <Text style={styles.qty}>{product.quantity} kg</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Assign Driver */}
            <View style={styles.assignBox}>
              <Picker
                selectedValue={selectedDriver[item._id] || ""}
                onValueChange={(value) =>
                  setSelectedDriver((prev: any) => ({
                    ...prev,
                    [item._id]: value,
                  }))
                }
                style={styles.picker}
              >
                <Picker.Item label="Select Driver" value="" />
                {drivers.map((driver) => (
                  <Picker.Item
                    key={driver._id}
                    label={driver.name}
                    value={driver._id}
                  />
                ))}
              </Picker>

              <TouchableOpacity
                style={styles.assignButton}
                onPress={() => assignDriver(item._id)}
              >
                <Text style={styles.assignText}>Assign</Text>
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
    backgroundColor: "#ffff",
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 25,
    color: "#111827",
  },
  card: {
    backgroundColor: "#CCE5Ff",
    borderRadius: 18,
    padding: 20,
    marginBottom: 22,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  orderId: {
    fontSize: 14,
    color: "#6b7280",
  },
  amount: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 50,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  delivered: {
    backgroundColor: "#dcfce7",
  },
  outForDelivery: {
    backgroundColor: "#fef3c7",
  },
  pending: {
    backgroundColor: "#fee2e2",
  },
  separator: {
    height: 1,
    backgroundColor: "#f1f5f9",
    marginVertical: 15,
  },

  section: {
    marginBottom: 18,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#000f",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  subValue: {
    fontSize: 13,
    color: "#6b7280",
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  qty: {
    fontWeight: "600",
    color: "#374151",
  },
  assignBox: {
    marginTop: 10,
  },
  picker: {
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
  },
  assignButton: {
    backgroundColor: "rgb(15 84 182);",
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 12,
    alignItems: "center",
  },

  assignText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
});
