// PreTaskAssign.tsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  FlatList,
  ViewStyle,
  TextStyle,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";

// Types
type Order = {
  id: number;
  customer: string;
  destination: string;
  status: string;
  items: number;
};

type DestinationGroup = {
  destination: string;
  orders: Order[];
  totalOrders: number;
  totalItems: number;
};

type RootStackParamList = {
  DestinationOrders: { destination: string; orders: Order[] };
  "admin/DestinationOrders": { destination: string; orders: Order[] };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Mock data
const mockOrders: Order[] = [
  { id: 1, customer: "Customer A", destination: "Wayanad", status: "pending", items: 3 },
  { id: 2, customer: "Customer B", destination: "Kannur", status: "pending", items: 2 },
  { id: 3, customer: "Customer C", destination: "Wayanad", status: "pending", items: 1 },
  { id: 4, customer: "Customer D", destination: "Kozhikode", status: "pending", items: 4 },
  { id: 5, customer: "Customer E", destination: "Kannur", status: "pending", items: 2 },
  { id: 6, customer: "Customer F", destination: "Malappuram", status: "pending", items: 1 },
];

export default function PreTaskAssign() {
  const navigation = useNavigation<NavigationProp>();
  const [destinations, setDestinations] = useState<DestinationGroup[]>([]);

  useEffect(() => {
    // Group orders by destination
    const groupedOrders: Record<string, DestinationGroup> = mockOrders.reduce((acc, order) => {
      if (!acc[order.destination]) {
        acc[order.destination] = {
          destination: order.destination,
          orders: [],
          totalOrders: 0,
          totalItems: 0,
        };
      }
      acc[order.destination].orders.push(order);
      acc[order.destination].totalOrders += 1;
      acc[order.destination].totalItems += order.items;
      return acc;
    }, {} as Record<string, DestinationGroup>);

    setDestinations(Object.values(groupedOrders));
  }, []);

  const handleDestinationPress = (destination: DestinationGroup) => {
    navigation.navigate("admin/DestinationOrders", {
      destination: destination.destination,
      orders: destination.orders,
    });
  };

  const DestinationCard = ({ item }: { item: DestinationGroup }) => (
    <TouchableOpacity
      style={styles.destinationCard}
      onPress={() => handleDestinationPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.destinationName}>{item.destination}</Text>
        <View style={styles.orderCountBadge}>
          <Text style={styles.orderCountText}>{item.totalOrders}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Total Orders:</Text>
          <Text style={styles.statValue}>{item.totalOrders}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Total Items:</Text>
          <Text style={styles.statValue}>{item.totalItems}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Status:</Text>
          <Text style={[styles.statValue, styles.pendingStatus]}>Pending</Text>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.viewOrdersText}>View Orders →</Text>
      </View>
    </TouchableOpacity>
  );

  const QuickStats = () => (
    <View style={styles.quickStatsContainer}>
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>{destinations.length}</Text>
        <Text style={styles.statLabel}>Destinations</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>
          {destinations.reduce((sum, dest) => sum + dest.totalOrders, 0)}
        </Text>
        <Text style={styles.statLabel}>Total Orders</Text>
      </View>
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>
          {destinations.reduce((sum, dest) => sum + dest.totalItems, 0)}
        </Text>
        <Text style={styles.statLabel}>Total Items</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Pre-Task Assignment</Text>
            <Text style={styles.subtitle}>Manage orders by destination</Text>
          </View>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
        </View>
      </View>

      <QuickStats />

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Destinations</Text>
        {destinations.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No pending orders found</Text>
            <Text style={styles.emptyStateSubtext}>
              All orders have been assigned or there are no new orders.
            </Text>
          </View>
        ) : (
          <FlatList
            data={destinations}
            renderItem={({ item }) => <DestinationCard item={item} />}
            keyExtractor={(item) => item.destination}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.refreshButton}>
          <Text style={styles.refreshButtonText}>Refresh</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create<{
  container: ViewStyle;
  header: ViewStyle;
  headerTop: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
  backButton: ViewStyle;
  backButtonText: TextStyle;
  quickStatsContainer: ViewStyle;
  statBox: ViewStyle;
  statNumber: TextStyle;
  statLabel: TextStyle;
  content: ViewStyle;
  sectionTitle: TextStyle;
  listContent: ViewStyle;
  destinationCard: ViewStyle;
  cardHeader: ViewStyle;
  destinationName: TextStyle;
  orderCountBadge: ViewStyle;
  orderCountText: TextStyle;
  cardContent: ViewStyle;
  statRow: ViewStyle;
  statValue: TextStyle;
  pendingStatus: TextStyle;
  cardFooter: ViewStyle;
  viewOrdersText: TextStyle;
  emptyState: ViewStyle;
  emptyStateText: TextStyle;
  emptyStateSubtext: TextStyle;
  actionContainer: ViewStyle;
  refreshButton: ViewStyle;
  refreshButtonText: TextStyle;
}>({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: { backgroundColor: "#FFFFFF", paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  title: { fontSize: 28, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  subtitle: { fontSize: 16, color: "#6B7280", fontWeight: "400" },
  backButton: { backgroundColor: "#F3F4F6", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  backButtonText: { fontSize: 14, fontWeight: "600", color: "#374151" },
  quickStatsContainer: { flexDirection: "row", paddingHorizontal: 24, paddingVertical: 20, backgroundColor: "#FFFFFF", marginHorizontal: 16, marginTop: -10, borderRadius: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  statBox: { flex: 1, alignItems: "center" },
  statNumber: { fontSize: 24, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  statLabel: { fontSize: 14, color: "#6B7280", fontWeight: "500" as "500", textAlign: "center" },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 24 },
  sectionTitle: { fontSize: 20, fontWeight: "600", color: "#1F2937", marginBottom: 16 },
  listContent: { paddingBottom: 20 },
  destinationCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3, borderLeftWidth: 4, borderLeftColor: "#3B82F6" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  destinationName: { fontSize: 20, fontWeight: "600", color: "#1F2937" },
  orderCountBadge: { backgroundColor: "#EF4444", borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, minWidth: 24, alignItems: "center" },
  orderCountText: { color: "#FFFFFF", fontSize: 12, fontWeight: "600" },
  cardContent: { marginBottom: 16 },
  statRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  statValue: { fontSize: 14, color: "#1F2937", fontWeight: "600" },
  pendingStatus: { color: "#F59E0B" },
  cardFooter: { borderTopWidth: 1, borderTopColor: "#F3F4F6", paddingTop: 12, alignItems: "flex-end" },
  viewOrdersText: { color: "#3B82F6", fontSize: 14, fontWeight: "600" },
  emptyState: { alignItems: "center", justifyContent: "center", paddingVertical: 60 },
  emptyStateText: { fontSize: 18, fontWeight: "600", color: "#6B7280", marginBottom: 8 },
  emptyStateSubtext: { fontSize: 14, color: "#9CA3AF", textAlign: "center" },
  actionContainer: { flexDirection: "row", paddingHorizontal: 24, paddingVertical: 20, backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#E5E7EB", gap: 12 },
  refreshButton: { flex: 1, backgroundColor: "#3064ceff", paddingVertical: 16, borderRadius: 12, alignItems: "center" },
  refreshButtonText: { color: "#f1f6fdff", fontSize: 16, fontWeight: "600" },
});
