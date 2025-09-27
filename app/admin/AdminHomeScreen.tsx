// AdminHomeScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

// Simple emoji icons (replace with vector-icons later)
const Icon = ({ symbol }: { symbol: string }) => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>{symbol}</Text>
  </View>
);

export default function AdminHomeScreen() {
  const router = useRouter();

  const handlePress = (action: string) => {
    switch (action) {
      case "Add Routes":
        router.push("/admin/AssignRoutesToDriver");
        break;
      case "View Orders":
        Alert.alert("Info", "Orders screen will be implemented next");
        break;
      default:
        console.log(`Action ${action} not implemented yet`);
    }
  };

  const handleStatPress = (type: string) => {
    if (type === "pending") {
      Alert.alert("Pending Orders", "Navigate to pending orders list");
    } else if (type === "transit") {
      Alert.alert("Transit Orders", "Navigate to orders in transit");
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => router.replace("/admin/login"),
      },
    ]);
  };

  // Mock order stats
  const orderStats = {
    totalReceived: 342,
    assigned: 156,
    completed: 124,
    onTransit: 32,
    newPending: 18,
  };

  const quickStats = [
    {
      title: "New Pending",
      count: orderStats.newPending,
      subtitle: "Awaiting assignment",
      color: "#F59E0B",
      bgColor: "#FEF3C7",
      icon: "⏳",
      onPress: () => handleStatPress("pending"),
    },
    {
      title: "On Transit",
      count: orderStats.onTransit,
      subtitle: "Currently delivering",
      color: "#3B82F6",
      bgColor: "#DBEAFE",
      icon: "🚚",
      onPress: () => handleStatPress("transit"),
    },
  ];

  const actions = [
    {
      title: "Manage Routes",
      subtitle: "Assign routes to drivers",
      icon: "🛣️",
      action: "Add Routes",
      color: "#6366F1",
    },
    {
      title: "View Orders",
      subtitle: "Monitor all orders",
      icon: "📦",
      action: "View Orders",
      color: "#10B981",
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Admin Dashboard</Text>
            <Text style={styles.subtitle}>Delivery Management Overview</Text>
          </View>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <Icon symbol="🚪" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Order Statistics */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Order Statistics</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{orderStats.totalReceived}</Text>
            <Text style={styles.statLabel}>Total Received</Text>
            <View
              style={[styles.statIndicator, { backgroundColor: "#E5E7EB" }]}
            />
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{orderStats.assigned}</Text>
            <Text style={styles.statLabel}>Assigned</Text>
            <View
              style={[styles.statIndicator, { backgroundColor: "#3B82F6" }]}
            />
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{orderStats.completed}</Text>
            <Text style={styles.statLabel}>Completed</Text>
            <View
              style={[styles.statIndicator, { backgroundColor: "#10B981" }]}
            />
          </View>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.quickActionsSection}>
        {quickStats.map((stat, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.quickActionCard, { backgroundColor: stat.bgColor }]}
            onPress={stat.onPress}
            activeOpacity={0.7}
          >
            <View style={styles.quickActionContent}>
              <View
                style={[styles.quickActionIcon, { backgroundColor: stat.color + "20" }]}
              >
                <Icon symbol={stat.icon} />
              </View>
              <View style={styles.quickActionText}>
                <Text style={[styles.quickActionNumber, { color: stat.color }]}>
                  {stat.count}
                </Text>
                <Text style={styles.quickActionTitle}>{stat.title}</Text>
                <Text style={styles.quickActionSubtitle}>{stat.subtitle}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Actions */}
      <View style={styles.actionsSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        {actions.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.actionCard, { borderLeftColor: item.color }]}
            onPress={() => handlePress(item.action)}
            activeOpacity={0.7}
          >
            <View style={styles.actionContent}>
              <View
                style={[styles.actionIconWrapper, { backgroundColor: `${item.color}15` }]}
              >
                <Icon symbol={item.icon} />
              </View>
              <View style={styles.actionTextContent}>
                <Text style={styles.actionTitle}>{item.title}</Text>
                <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
              </View>
              <View style={styles.actionArrow}>
                <Text style={styles.arrowText}>›</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },

  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: { flexDirection: "row", justifyContent: "space-between" },
  headerTextContainer: { flex: 1 },
  title: { fontSize: 28, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#6B7280" },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginLeft: 16,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#EF4444",
    marginLeft: 6,
  },

  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12 },

  statsSection: { paddingHorizontal: 24, paddingTop: 32 },
  statsGrid: { flexDirection: "row", justifyContent: "space-between" },
  statCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 18,
    marginHorizontal: 4,
    alignItems: "center",
    elevation: 3,
  },
  statNumber: { fontSize: 24, fontWeight: "700", marginBottom: 4 },
  statLabel: { fontSize: 12, color: "#6B7280", marginBottom: 8 },
  statIndicator: { width: 32, height: 3, borderRadius: 2 },

  quickActionsSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 6,
    elevation: 3,
  },
  quickActionContent: { flexDirection: "row", alignItems: "center" },
  quickActionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  quickActionText: { flex: 1 },
  quickActionNumber: { fontSize: 22, fontWeight: "700" },
  quickActionTitle: { fontSize: 14, fontWeight: "600" },
  quickActionSubtitle: { fontSize: 12, color: "#6B7280" },

  actionsSection: { paddingHorizontal: 24, paddingTop: 24 },
  actionCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    elevation: 3,
  },
  actionContent: { flexDirection: "row", alignItems: "center", padding: 18 },
  actionIconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  actionTextContent: { flex: 1 },
  actionTitle: { fontSize: 16, fontWeight: "600" },
  actionSubtitle: { fontSize: 13, color: "#6B7280" },
  actionArrow: { marginLeft: 10 },
  arrowText: { fontSize: 22, color: "#D1D5DB" },

  iconContainer: { width: 32, height: 32, justifyContent: "center", alignItems: "center" },
  iconText: { fontSize: 18 },
});
