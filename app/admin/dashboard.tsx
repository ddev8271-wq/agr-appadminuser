import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

import Drivers from "./drivers";
import Orders from "./orders";
import Products from "./products";
import AddProduct from "./add-product";

export default function AdminDashboard() {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1024;

  const [activePage, setActivePage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const slideAnim = useRef(new Animated.Value(-260)).current;

  const toggleMenu = () => {
    if (menuOpen) {
      Animated.timing(slideAnim, {
        toValue: -260,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setMenuOpen(false));
    } else {
      setMenuOpen(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case "orders":
        return <Orders />;
      case "drivers":
        return <Drivers />;
      case "products":
        return <Products />;
      case "add-product":
        return <AddProduct />;
      default:
        return <DashboardHome width={width} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      {/* MOBILE MENU BUTTON */}
      {!isDesktop && (
        <TouchableOpacity style={styles.menuButton} onPress={toggleMenu}>
          <Ionicons name="menu" size={26} color="#111" />
        </TouchableOpacity>
      )}

      {/* SIDEBAR */}
      {(menuOpen || isDesktop) && (
        <Animated.View
          style={[
            styles.sidebar,
            !isDesktop && { transform: [{ translateX: slideAnim }] },
          ]}
        >
          <Text style={styles.logo}>Agro Admin</Text>

          <SidebarItem
            label="Dashboard"
            icon="grid-outline"
            active={activePage === "dashboard"}
            onPress={() => {
              setActivePage("dashboard");
              toggleMenu();
            }}
          />

          <SidebarItem
            label="Orders"
            icon="receipt-outline"
            active={activePage === "orders"}
            onPress={() => {
              setActivePage("orders");
              toggleMenu();
            }}
          />

          <SidebarItem
            label="Drivers"
            icon="car-outline"
            active={activePage === "drivers"}
            onPress={() => {
              setActivePage("drivers");
              toggleMenu();
            }}
          />

          <SidebarItem
            label="Products"
            icon="cube-outline"
            active={activePage === "products"}
            onPress={() => {
              setActivePage("products");
              toggleMenu();
            }}
          />

          <SidebarItem
            label="Add Product"
            icon="add-circle-outline"
            active={activePage === "add-product"}
            onPress={() => {
              setActivePage("add-product");
              toggleMenu();
            }}
          />
        </Animated.View>
      )}

      {/* MAIN CONTENT */}
      <View
        style={[
          styles.main,
          isDesktop && { marginLeft: 260 },
          !isDesktop && { marginTop: 70 }, // prevents overlap
        ]}
      >
        {renderContent()}
      </View>
    </View>
  );
}

/* ================= Dashboard ================= */

function DashboardHome({ width }) {
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  let cardWidth = "30%";

  if (isTablet) cardWidth = "45%";
  if (isMobile) cardWidth = "100%";

  return (
    <ScrollView>
      <Text style={styles.dashboardTitle}>Dashboard Overview</Text>

      <View style={styles.cardsRow}>
        <StatCard
          icon="receipt-outline"
          color="#2563EB"
          number="128"
          label="Total Orders"
          width={cardWidth}
        />

        <StatCard
          icon="car-outline"
          color="#16A34A"
          number="24"
          label="Active Drivers"
          width={cardWidth}
        />

        <StatCard
          icon="cube-outline"
          color="#F59E0B"
          number="56"
          label="Products"
          width={cardWidth}
        />
      </View>

      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>Welcome Back 👋</Text>
        <Text style={styles.welcomeText}>
          Manage orders, drivers, and products easily from your admin dashboard.
        </Text>
      </View>
    </ScrollView>
  );
}

/* ================= STAT CARD ================= */

function StatCard({ icon, color, number, label, width }) {
  return (
    <View style={[styles.statCard, { width }]}>
      <Ionicons name={icon} size={26} color={color} />
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

/* ================= SIDEBAR ITEM ================= */

function SidebarItem({ label, icon, onPress, active }) {
  return (
    <TouchableOpacity
      style={[styles.sidebarItem, active && styles.activeSidebar]}
      onPress={onPress}
    >
      <Ionicons name={icon} size={20} color={active ? "#fff" : "#94A3B8"} />
      <Text style={[styles.sidebarText, active && { color: "#fff" }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
  },

  menuButton: {
    position: "absolute",
    top: 20,
    left: 15,
    zIndex: 200,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    elevation: 6,
  },

  sidebar: {
    width: 260,
    backgroundColor: "#0f172a",
    paddingTop: 60,
    paddingHorizontal: 20,
    position: "absolute",
    height: "100%",
    zIndex: 100,
  },

  logo: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 40,
  },

  sidebarItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  activeSidebar: {
    backgroundColor: "#2563EB",
  },

  sidebarText: {
    marginLeft: 12,
    color: "#94A3B8",
    fontSize: 14,
  },

  main: {
    flex: 1,
    padding: 20,
  },

  dashboardTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 30,
  },

  cardsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statCard: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 16,
    alignItems: "center",
    elevation: 5,
    marginBottom: 20,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 10,
    color: "#0f172a",
  },

  statLabel: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 4,
  },

  welcomeCard: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 16,
    elevation: 4,
  },

  welcomeTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: "#111827",
  },

  welcomeText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
  },
});
