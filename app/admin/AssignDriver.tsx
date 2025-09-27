// AssignDriver.tsx
import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar, 
  ScrollView,
  Alert
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";

// Mock delivery boys data
const mockDeliveryBoys = [
  { id: 1, name: "Rahul Kumar", vehicle: "Bike", capacity: 5, currentLoad: 2, area: "Wayanad", phone: "9876543210", rating: 4.5 },
  { id: 2, name: "Suresh Nair", vehicle: "Car", capacity: 10, currentLoad: 5, area: "Wayanad", phone: "9876543211", rating: 4.2 },
  { id: 3, name: "Manu Das", vehicle: "Bike", capacity: 5, currentLoad: 0, area: "Kannur", phone: "9876543212", rating: 4.8 },
  { id: 4, name: "Anil Raj", vehicle: "Truck", capacity: 20, currentLoad: 8, area: "Wayanad", phone: "9876543213", rating: 4.1 },
];

type Order = {
  id: number;
  customer: string;
  destination: string;
  items: number;
};

type RouteParams = {
  order: Order;
  destination: string;
};

export default function AssignDriver() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: RouteParams }, "params">>();
  const { order, destination } = route.params;
  
  const [availableDrivers, setAvailableDrivers] = useState<typeof mockDeliveryBoys>([]);
  const [selectedDriver, setSelectedDriver] = useState<typeof mockDeliveryBoys[0] | null>(null);

  useEffect(() => {
    // Filter drivers by destination area and available capacity
    const filteredDrivers = mockDeliveryBoys.filter(
      driver => driver.area === destination && (driver.capacity - driver.currentLoad) >= order.items
    );
    setAvailableDrivers(filteredDrivers);
  }, [order, destination]);

  const handleAssign = (driver: typeof mockDeliveryBoys[0]) => {
    setSelectedDriver(driver);
    
    Alert.alert(
      "Confirm Assignment",
      `Assign order #${order.id} from ${order.customer} to ${driver.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Assign", 
          onPress: () => {
            // TODO: Replace with API call
            Alert.alert(
              "Assignment Successful",
              `Order assigned to ${driver.name}`,
              [
                { text: "OK", onPress: () => navigation.navigate("PreTaskAssign" as never) }
              ]
            );
          }
        }
      ]
    );
  };

  const DriverCard = ({ driver }: { driver: typeof mockDeliveryBoys[0] }) => {
    const availableCapacity = driver.capacity - driver.currentLoad;
    const isSelected = selectedDriver?.id === driver.id;
    
    return (
      <TouchableOpacity
        style={[styles.driverCard, isSelected && styles.selectedDriverCard]}
        onPress={() => handleAssign(driver)}
        activeOpacity={0.7}
      >
        <View style={styles.driverHeader}>
          <Text style={styles.driverName}>{driver.name}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {driver.rating}</Text>
          </View>
        </View>
        
        <View style={styles.driverDetails}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Vehicle:</Text>
            <Text style={styles.detailValue}>{driver.vehicle}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Capacity:</Text>
            <Text style={styles.detailValue}>
              {availableCapacity} available ({driver.currentLoad}/{driver.capacity})
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Phone:</Text>
            <Text style={styles.detailValue}>{driver.phone}</Text>
          </View>
        </View>
        
        <View style={styles.driverFooter}>
          <Text style={styles.areaTag}>{driver.area}</Text>
          <Text style={styles.assignText}>Tap to Assign →</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>Assign Order #{order.id}</Text>
            <Text style={styles.subtitle}>
              Assign to available drivers in {destination}
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
        </View>
        
        {/* Order Summary */}
        <View style={styles.orderSummary}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryDetails}>
            <Text style={styles.summaryText}>
              <Text style={styles.summaryLabel}>Customer:</Text> {order.customer}
            </Text>
            <Text style={styles.summaryText}>
              <Text style={styles.summaryLabel}>Items:</Text> {order.items} items
            </Text>
            <Text style={styles.summaryText}>
              <Text style={styles.summaryLabel}>Destination:</Text> {order.destination}
            </Text>
          </View>
        </View>
      </View>

      {/* Available Drivers */}
      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Available Drivers ({availableDrivers.length})
          </Text>
          <Text style={styles.sectionSubtitle}>
            Drivers with sufficient capacity for {order.items} items
          </Text>
          
          {availableDrivers.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No drivers available</Text>
              <Text style={styles.emptyStateSubtext}>
                No drivers have sufficient capacity for this order in {destination}
              </Text>
            </View>
          ) : (
            availableDrivers.map(driver => (
              <DriverCard key={driver.id} driver={driver} />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#6B7280", fontWeight: "400" },
  backButton: { backgroundColor: "#F3F4F6", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  backButtonText: { fontSize: 14, fontWeight: "600", color: "#374151" },
  orderSummary: { backgroundColor: "#F0F9FF", padding: 16, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: "#0EA5E9", marginTop: 12 },
  summaryTitle: { fontSize: 16, fontWeight: "600", color: "#1F2937", marginBottom: 8 },
  summaryDetails: { gap: 4 },
  summaryText: { fontSize: 14, color: "#374151" },
  summaryLabel: { fontWeight: "600", color: "#1F2937" },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#1F2937", marginBottom: 4 },
  sectionSubtitle: { fontSize: 14, color: "#6B7280", marginBottom: 16 },
  driverCard: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3, borderWidth: 2, borderColor: "transparent" },
  selectedDriverCard: { borderColor: "#10B981", backgroundColor: "#F0FDF4" },
  driverHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  driverName: { fontSize: 18, fontWeight: "600", color: "#1F2937" },
  ratingBadge: { backgroundColor: "#FFFBEB", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  ratingText: { fontSize: 12, fontWeight: "600", color: "#F59E0B" },
  driverDetails: { marginBottom: 12 },
  detailItem: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  detailLabel: { fontSize: 14, color: "#6B7280", fontWeight: "500" },
  detailValue: { fontSize: 14, color: "#1F2937", fontWeight: "600" },
  driverFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  areaTag: { backgroundColor: "#DBEAFE", color: "#1E40AF", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, fontSize: 12, fontWeight: "500" },
  assignText: { fontSize: 12, color: "#3B82F6", fontWeight: "600" },
  emptyState: { alignItems: "center", paddingVertical: 40 },
  emptyStateText: { fontSize: 16, color: "#6B7280", marginBottom: 8, fontWeight: "600" },
  emptyStateSubtext: { fontSize: 14, color: "#9CA3AF", textAlign: "center" },
});
