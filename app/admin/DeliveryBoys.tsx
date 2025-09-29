//This is the 2nd option in the bottom section of the page named as "Drivers"
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import React from "react";
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Define navigation types (update if you have a RootStackParamList)
type NavigationProp = StackNavigationProp<any>;

const AddIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>+</Text>
  </View>
);

const ViewIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>👥</Text>
  </View>
);

const PathIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>🗺️</Text>
  </View>
);

const TaskIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>📋</Text>
  </View>
);

export default function DeliveryBoys() {
  const navigation = useNavigation<NavigationProp>();

  const menuItems = [
    {
      title: "Add Driver",
      subtitle: "Register new delivery driver",
      icon: <AddIcon />,
      action: () => navigation.navigate("admin/Add_deliveryboy"),
      color: "#6366F1",
    },
    {
      title: "View Drivers",
      subtitle: "Manage all delivery drivers",
      icon: <ViewIcon />,
      action: () => navigation.navigate("admin/ViewDrivers"),
      color: "#10B981",
    },
    {
      title: "Set Routes",
      subtitle: "Plan delivery routes",
      icon: <PathIcon />,
      action: () => navigation.navigate("admin/AssignRoutesToDriver"),
      color: "#F59E0B",
    },
    {
      title: "Assign Tasks",
      subtitle: "Allocate delivery tasks",
      icon: <TaskIcon />,
      action: () => navigation.navigate("admin/PreTaskAssign"),
      color: "#EF4444",
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <Text style={styles.title}>Delivery Management</Text>
        <Text style={styles.subtitle}>Manage your delivery operations</Text>
      </View>

      <View style={styles.grid}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, { borderLeftColor: item.color }]}
            onPress={item.action}
            activeOpacity={0.7}
          >
            <View style={styles.cardContent}>
              <View style={[styles.iconWrapper, { backgroundColor: `${item.color}15` }]}>
                {item.icon}
              </View>
              <View style={styles.textContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>
              <View style={styles.arrow}>
                <Text style={styles.arrowText}>›</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>24</Text>
          <Text style={styles.statsLabel}>Active Drivers</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>156</Text>
          <Text style={styles.statsLabel}>Deliveries Today</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    
  },
  header: {  
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "400",
  },
  grid: {
    paddingHorizontal: 24,
    flex: 1,
    backgroundColor:"#f5f5f5ff"
  },
  card: {
    marginTop:10,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  iconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  iconContainer: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    fontSize: 20,
  },
  textContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "400",
  },
  arrow: {
    marginLeft: 12,
  },
  arrowText: {
    fontSize: 24,
    color: "#D1D5DB",
    fontWeight: "300",
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingBottom: 32,
    backgroundColor:"#f5f5f5ff",
    
    gap: 16,
  },
  statsCard: {
    
    flex: 1,
    backgroundColor: "#ffffffff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  statsNumber: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  statsLabel: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
});
