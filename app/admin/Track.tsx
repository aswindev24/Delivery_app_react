import React, { useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const { width } = Dimensions.get("window");

// Driver type
interface Driver {
  id: string;
  name: string;
  status: "delivering" | "available" | "returning" | "break" | "offline";
  ordersCount: number;
  area: string;
  lastUpdate: string;
  estimatedReturn: string;
  location: { lat: number; lng: number };
}

// Mock data
const mockDeliveryBoys: Driver[] = [
  { id: "DB001", name: "Mike Johnson", status: "delivering", ordersCount: 3, area: "Downtown", lastUpdate: "2 min ago", estimatedReturn: "45 min", location: { lat: 40.7128, lng: -74.006 } },
  { id: "DB002", name: "Sarah Wilson", status: "delivering", ordersCount: 2, area: "Uptown", lastUpdate: "1 min ago", estimatedReturn: "30 min", location: { lat: 40.7589, lng: -73.9851 } },
  { id: "DB003", name: "Alex Chen", status: "returning", ordersCount: 0, area: "Midtown", lastUpdate: "5 min ago", estimatedReturn: "15 min", location: { lat: 40.7505, lng: -73.9934 } },
  { id: "DB004", name: "David Smith", status: "delivering", ordersCount: 4, area: "Brooklyn", lastUpdate: "3 min ago", estimatedReturn: "1h 20min", location: { lat: 40.6782, lng: -73.9442 } },
  { id: "DB005", name: "Lisa Garcia", status: "break", ordersCount: 1, area: "Queens", lastUpdate: "10 min ago", estimatedReturn: "25 min", location: { lat: 40.7282, lng: -73.7949 } },
  { id: "DB006", name: "Robert Brown", status: "delivering", ordersCount: 2, area: "Bronx", lastUpdate: "1 min ago", estimatedReturn: "55 min", location: { lat: 40.8448, lng: -73.8648 } },
  { id: "DB007", name: "Emily Davis", status: "available", ordersCount: 0, area: "Staten Island", lastUpdate: "7 min ago", estimatedReturn: "0 min", location: { lat: 40.5795, lng: -74.1502 } },
  { id: "DB008", name: "James Wilson", status: "delivering", ordersCount: 3, area: "Manhattan", lastUpdate: "4 min ago", estimatedReturn: "40 min", location: { lat: 40.7831, lng: -73.9712 } },
];

export default function Track() {
  const [deliveryBoys, setDeliveryBoys] = useState<Driver[]>(mockDeliveryBoys);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<Driver["status"] | "all">("all");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setDeliveryBoys(prev => prev.map(driver => ({
        ...driver,
        lastUpdate: Math.random() > 0.7 ? `${Math.floor(Math.random() * 5) + 1} min ago` : driver.lastUpdate
      })));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: Driver["status"]) => {
    switch (status) {
      case "delivering": return "#3B82F6";
      case "available": return "#10B981";
      case "returning": return "#F59E0B";
      case "break": return "#EF4444";
      case "offline": return "#6B7280";
      default: return "#6B7280";
    }
  };

  const getStatusIcon = (status: Driver["status"]) => {
    switch (status) {
      case "delivering": return "🚚";
      case "available": return "✅";
      case "returning": return "↩️";
      case "break": return "☕";
      case "offline": return "⚫";
      default: return "❓";
    }
  };

  const filteredDrivers = deliveryBoys.filter(driver => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.area.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === "all" || driver.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleDriverPress = (driver: Driver) => {
    setSelectedDriver(driver);
    setShowMap(true);
  };

  const handleMapView = () => {
    Alert.alert(
      "Map View",
      "Opening live map with all active delivery personnel...",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Open Map", onPress: () => console.log("Opening map view") }
      ]
    );
  };

  const handleEmergencyAlert = () => {
    Alert.alert(
      "Emergency Alert",
      "Send emergency alert to all delivery personnel?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Send Alert", style: "destructive", onPress: () => console.log("Emergency alert sent") }
      ]
    );
  };

  const statsData = {
    activeDrivers: deliveryBoys.filter(d => d.status === "delivering").length,
    availableDrivers: deliveryBoys.filter(d => d.status === "available").length,
    totalOrders: deliveryBoys.reduce((sum, d) => sum + d.ordersCount, 0),
    avgDeliveryTime: "42 min"
  };

  const filterOptions = [
    { label: "All Drivers", value: "all" },
    { label: "Delivering", value: "delivering" },
    { label: "Available", value: "available" },
    { label: "Returning", value: "returning" },
    { label: "On Break", value: "break" },
  ] as const;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Live Tracking</Text>
        <Text style={styles.subtitle}>Real-time delivery personnel monitoring</Text>
      </View>

      {/* Stats Overview */}
      <View style={styles.statsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statsContent}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{statsData.activeDrivers}</Text>
            <Text style={styles.statLabel}>Active</Text>
            <View style={[styles.statIndicator, { backgroundColor: "#3B82F6" }]} />
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{statsData.availableDrivers}</Text>
            <Text style={styles.statLabel}>Available</Text>
            <View style={[styles.statIndicator, { backgroundColor: "#10B981" }]} />
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{statsData.totalOrders}</Text>
            <Text style={styles.statLabel}>Orders</Text>
            <View style={[styles.statIndicator, { backgroundColor: "#F59E0B" }]} />
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{statsData.avgDeliveryTime}</Text>
            <Text style={styles.statLabel}>Avg Time</Text>
            <View style={[styles.statIndicator, { backgroundColor: "#6B7280" }]} />
          </View>
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.mapButton} onPress={handleMapView}>
          <Text style={styles.mapButtonIcon}>🗺️</Text>
          <Text style={styles.mapButtonText}>View All on Map</Text>
        </TouchableOpacity>
        {/* <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyAlert}>
          <Text style={styles.emergencyButtonIcon}>🚨</Text>
          <Text style={styles.emergencyButtonText}>Emergency</Text>
        </TouchableOpacity> */}
      </View>

      {/* Search and Filter */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search drivers, areas, or IDs..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilters(true)}>
            <Text style={styles.filterButtonIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Drivers List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.driversSection}>
          <Text style={styles.sectionTitle}>Delivery Personnel ({filteredDrivers.length})</Text>
          
          {filteredDrivers.map(driver => (
            <TouchableOpacity
              key={driver.id}
              style={styles.driverCard}
              onPress={() => handleDriverPress(driver)}
              activeOpacity={0.7}
            >
              <View style={styles.driverHeader}>
                <View style={styles.driverInfo}>
                  <Text style={styles.driverName}>{driver.name}</Text>
                  <Text style={styles.driverId}>{driver.id}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(driver.status) + "20" }]}>
                  <Text style={styles.statusIcon}>{getStatusIcon(driver.status)}</Text>
                  <Text style={[styles.statusText, { color: getStatusColor(driver.status) }]}>
                    {driver.status.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.driverDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Area:</Text>
                  <Text style={styles.detailValue}>{driver.area}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Orders:</Text>
                  <Text style={styles.detailValue}>{driver.ordersCount}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>ETA Return:</Text>
                  <Text style={styles.detailValue}>{driver.estimatedReturn}</Text>
                </View>
              </View>

              <View style={styles.driverFooter}>
                <Text style={styles.lastUpdate}>Last update: {driver.lastUpdate}</Text>
                <Text style={styles.viewLocationText}>📍 View Location</Text>
              </View>
            </TouchableOpacity>
          ))}

          {filteredDrivers.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>🔍</Text>
              <Text style={styles.emptyStateText}>No drivers found</Text>
              <Text style={styles.emptyStateSubtext}>
                Try adjusting your search or filter criteria
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <Modal visible={showFilters} transparent animationType="slide" onRequestClose={() => setShowFilters(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter Drivers</Text>
            {filterOptions.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[styles.filterOption, selectedFilter === option.value && styles.selectedFilter]}
                onPress={() => {
                  setSelectedFilter(option.value as Driver["status"] | "all");
                  setShowFilters(false);
                }}
              >
                <Text style={[styles.filterOptionText, selectedFilter === option.value && styles.selectedFilterText]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowFilters(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Driver Map Modal */}
      <Modal visible={showMap} transparent animationType="slide" onRequestClose={() => setShowMap(false)}>
        <View style={styles.mapModalOverlay}>
          <View style={styles.mapModalContent}>
            <View style={styles.mapModalHeader}>
              <TouchableOpacity style={styles.backButton} onPress={() => setShowMap(false)}>
                <Text style={styles.backButtonText}>←</Text>
              </TouchableOpacity>
              <Text style={styles.mapModalTitle}>{selectedDriver?.name} - Live Location</Text>
            </View>

            <View style={styles.mapContainer}>
              <Text style={styles.mapPlaceholder}>🗺️</Text>
              <Text style={styles.mapPlaceholderText}>Live Map View</Text>
              <Text style={styles.mapPlaceholderSubtext}>Real-time location tracking for {selectedDriver?.name}</Text>
              
              {selectedDriver && (
                <View style={styles.driverInfoOverlay}>
                  <Text style={styles.overlayDriverName}>{selectedDriver.name}</Text>
                  <Text style={styles.overlayDriverStatus}>Status: {selectedDriver.status.toUpperCase()}</Text>
                  <Text style={styles.overlayDriverArea}>Area: {selectedDriver.area}</Text>
                  <Text style={styles.overlayDriverOrders}>Active Orders: {selectedDriver.ordersCount}</Text>
                </View>
              )}
            </View>

            <View style={styles.mapActions}>
              <TouchableOpacity style={styles.callButton}>
                <Text style={styles.callButtonText}>📞 Call Driver</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.messageButton}>
                <Text style={styles.messageButtonText}>💬 Send Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Paste your original styles here (no changes needed)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 24, backgroundColor: "#FFFFFF" },
  title: { fontSize: 32, fontWeight: "700", color: "#1F2937", marginBottom: 8 },
  subtitle: { fontSize: 16, color: "#6B7280", fontWeight: "400" },
  statsContainer: { backgroundColor: "#ffffffff", paddingVertical: 16 },
  statsContent: { paddingHorizontal: 24, gap: 16 },
  statCard: { backgroundColor: "#f1f2f3ff", borderRadius: 12, padding: 16, alignItems: "center", minWidth: 80 },
  statNumber: { fontSize: 24, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  statLabel: { fontSize: 12, color: "#6B7280", fontWeight: "500", marginBottom: 8 },
  statIndicator: { width: 32, height: 3, borderRadius: 2 },
  quickActions: { flexDirection: "row", paddingHorizontal: 24, paddingVertical: 16, gap: 12 },
  mapButton: { flex: 1, backgroundColor: "#4F46E5", borderRadius: 12, paddingVertical: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  mapButtonIcon: { fontSize: 20 },
  mapButtonText: { color: "#FFFFFF", fontWeight: "600" },
  emergencyButton: { flex: 1, backgroundColor: "#EF4444", borderRadius: 12, paddingVertical: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  emergencyButtonIcon: { fontSize: 20 },
  emergencyButtonText: { color: "#FFFFFF", fontWeight: "600" },
  searchSection: { paddingHorizontal: 24, marginTop: 16 },
  searchContainer: { flexDirection: "row", gap: 12 },
  searchInputContainer: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#E5E7EB", borderRadius: 12, paddingHorizontal: 12, gap: 8 },
  searchIcon: { fontSize: 16 },
  searchInput: { flex: 1, height: 40, color: "#1F2937" },
  filterButton: { width: 48, height: 40, backgroundColor: "#E5E7EB", borderRadius: 12, alignItems: "center", justifyContent: "center" },
  filterButtonIcon: { fontSize: 20 },
  content: { flex: 1, paddingHorizontal: 24, marginTop: 16 },
  driversSection: { gap: 12 },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginBottom: 12, color: "#1F2937" },
  driverCard: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOpacity: 0.05, shadowOffset: { width: 0, height: 1 }, shadowRadius: 4, elevation: 1 },
  driverHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  driverInfo: {},
  driverName: { fontSize: 16, fontWeight: "700", color: "#1F2937" },
  driverId: { fontSize: 12, color: "#6B7280" },
  statusBadge: { flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, gap: 4 },
  statusIcon: { fontSize: 14 },
  statusText: { fontSize: 12, fontWeight: "600" },
  driverDetails: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  detailRow: { flexDirection: "row", gap: 4 },
  detailLabel: { fontSize: 12, color: "#6B7280", fontWeight: "500" },
  detailValue: { fontSize: 12, fontWeight: "600", color: "#1F2937" },
  driverFooter: { flexDirection: "row", justifyContent: "space-between" },
  lastUpdate: { fontSize: 12, color: "#6B7280" },
  viewLocationText: { fontSize: 12, fontWeight: "600", color: "#3B82F6" },
  emptyState: { alignItems: "center", paddingVertical: 32 },
  emptyStateIcon: { fontSize: 32, marginBottom: 8 },
  emptyStateText: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  emptyStateSubtext: { fontSize: 12, color: "#6B7280" },
  modalOverlay: { flex: 1, backgroundColor: "#00000080", justifyContent: "center", alignItems: "center" },
  modalContent: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 24, width: width - 48 },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 16 },
  filterOption: { paddingVertical: 12 },
  filterOptionText: { fontSize: 16 },
  selectedFilter: { backgroundColor: "#E5E7EB", borderRadius: 12 },
  selectedFilterText: { fontWeight: "700" },
  closeButton: { marginTop: 16, alignSelf: "flex-end" },
  closeButtonText: { fontSize: 16, color: "#3B82F6", fontWeight: "700" },
  mapModalOverlay: { flex: 1, backgroundColor: "#00000080", justifyContent: "center", alignItems: "center" },
  mapModalContent: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, width: width - 24, flex: 1 },
  mapModalHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  backButton: { padding: 8 },
  backButtonText: { fontSize: 20 },
  mapModalTitle: { fontSize: 18, fontWeight: "700", marginLeft: 16 },
  mapContainer: { flex: 1, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, marginBottom: 16 },
  mapPlaceholder: { fontSize: 48 },
  mapPlaceholderText: { fontSize: 16, fontWeight: "600" },
  mapPlaceholderSubtext: { fontSize: 12, color: "#6B7280", marginTop: 4 },
  driverInfoOverlay: { marginTop: 12, alignItems: "center" },
  overlayDriverName: { fontSize: 16, fontWeight: "700" },
  overlayDriverStatus: { fontSize: 14, color: "#6B7280", marginTop: 4 },
  overlayDriverArea: { fontSize: 14, color: "#6B7280", marginTop: 2 },
  overlayDriverOrders: { fontSize: 14, color: "#6B7280", marginTop: 2 },
  mapActions: { flexDirection: "row", justifyContent: "space-around" },
  callButton: { backgroundColor: "#10B981", padding: 12, borderRadius: 12, flex: 1, marginRight: 8, alignItems: "center" },
  callButtonText: { color: "#FFFFFF", fontWeight: "700" },
  messageButton: { backgroundColor: "#3B82F6", padding: 12, borderRadius: 12, flex: 1, marginLeft: 8, alignItems: "center" },
  messageButtonText: { color: "#FFFFFF", fontWeight: "700" },
});
