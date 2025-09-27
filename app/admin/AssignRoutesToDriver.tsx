import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Alert,
  StatusBar,
  Modal,
} from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";

// Define types
type Driver = {
  id: number;
  name: string;
  phone: string;
  status: "active" | "busy" | "offline";
  currentRoute: string | null;
};

type RouteType = {
  id: number;
  name: string;
  areas: string[];
  distance: string;
};

export default function AssignRoutesToDriver() {
  const navigation = useNavigation<NavigationProp<any>>();

  const mockDrivers: Driver[] = [
    { id: 1, name: "John Smith", phone: "+1234567890", status: "active", currentRoute: null },
    { id: 2, name: "Mike Johnson", phone: "+1234567891", status: "active", currentRoute: "Downtown Route" },
    { id: 3, name: "Sarah Wilson", phone: "+1234567892", status: "active", currentRoute: null },
    { id: 4, name: "David Brown", phone: "+1234567893", status: "busy", currentRoute: "Suburban Route" },
    { id: 5, name: "Emily Davis", phone: "+1234567894", status: "active", currentRoute: null },
    { id: 6, name: "Chris Martinez", phone: "+1234567895", status: "active", currentRoute: "Industrial Route" },
    { id: 7, name: "Lisa Anderson", phone: "+1234567896", status: "active", currentRoute: null },
    { id: 8, name: "Robert Taylor", phone: "+1234567897", status: "active", currentRoute: null },
  ];

  const mockRoutes: RouteType[] = [
    { id: 1, name: "Downtown Route", areas: ["Area 1", "Area 2", "Area 3"], distance: "15 km" },
    { id: 2, name: "Suburban Route", areas: ["Area 4", "Area 5"], distance: "22 km" },
    { id: 3, name: "Industrial Route", areas: ["Area 6", "Area 7", "Area 8"], distance: "18 km" },
    { id: 4, name: "North Side Route", areas: ["Area 9", "Area 10"], distance: "12 km" },
    { id: 5, name: "East Side Route", areas: ["Area 11", "Area 12", "Area 13"], distance: "20 km" },
  ];

  const [drivers, setDrivers] = useState<Driver[]>(mockDrivers);
  const [routes, setRoutes] = useState<RouteType[]>(mockRoutes);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [showRouteModal, setShowRouteModal] = useState<boolean>(false);
  const [filteredDrivers, setFilteredDrivers] = useState<Driver[]>(mockDrivers);
  const [activeTab, setActiveTab] = useState<"assigned" | "notAssigned">("notAssigned");

  // Filter drivers based on search query
  useEffect(() => {
    const filtered = drivers.filter(driver =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery)
    );
    setFilteredDrivers(filtered);
  }, [searchQuery, drivers]);

  const handleDriverSelect = (driver: Driver) => {
    setSelectedDriver(driver);
    setShowRouteModal(true);
  };

  const handleRouteAssign = (route: RouteType) => {
    if (!selectedDriver) {
      Alert.alert("Error", "No driver selected");
      return;
    }

    const updatedDrivers = drivers.map(driver =>
      driver.id === selectedDriver.id ? { ...driver, currentRoute: route.name } : driver
    );

    setDrivers(updatedDrivers);
    Alert.alert("Route Assigned", `${route.name} has been assigned to ${selectedDriver.name}`);
    setShowRouteModal(false);
    setSelectedDriver(null);
  };

  const handleRemoveRoute = (driver: Driver) => {
    Alert.alert("Remove Route", `Remove route assignment from ${driver.name}?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => {
          const updatedDrivers = drivers.map(d =>
            d.id === driver.id ? { ...d, currentRoute: null } : d
          );
          setDrivers(updatedDrivers);
        },
      },
    ]);
  };

  const getStatusColor = (status: Driver["status"]) => {
    switch (status) {
      case "active": return "#10B981";
      case "busy": return "#F59E0B";
      case "offline": return "#EF4444";
      default: return "#6B7280";
    }
  };

  const totalDrivers = drivers.length;
  const totalRoutes = routes.length;
  const assignedDrivers = drivers.filter(d => d.currentRoute).length;
  const notAssignedDrivers = totalDrivers - assignedDrivers;

  const getDisplayDrivers = () => {
    return activeTab === "assigned"
      ? filteredDrivers.filter(d => d.currentRoute)
      : filteredDrivers.filter(d => !d.currentRoute);
  };

  const displayDrivers = getDisplayDrivers();

  const renderDriverCard = ({ item }: { item: Driver }) => (
    <TouchableOpacity
      style={styles.driverCard}
      onPress={() => activeTab === "notAssigned" && handleDriverSelect(item)}
      activeOpacity={activeTab === "notAssigned" ? 0.7 : 1}
    >
      <View style={styles.driverInfo}>
        <View style={styles.driverHeader}>
          <View style={styles.driverNameContainer}>
            <Text style={styles.driverName}>{item.name}</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
              <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
            </View>
          </View>
          <Text style={styles.driverPhone}>{item.phone}</Text>
        </View>
        {activeTab === "assigned" && item.currentRoute && (
          <View style={styles.routeInfo}>
            <Text style={styles.routeLabel}>Assigned Route:</Text>
            <Text style={styles.routeValue}>{item.currentRoute}</Text>
          </View>
        )}
      </View>
      {activeTab === "assigned" ? (
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveRoute(item)}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.arrow}>
          <Text style={styles.arrowText}>›</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderRouteCard = ({ item }: { item: RouteType }) => (
    <TouchableOpacity
      style={styles.routeCard}
      onPress={() => handleRouteAssign(item)}
      activeOpacity={0.7}
    >
      <View style={styles.routeCardContent}>
        <View style={styles.routeHeader}>
          <Text style={styles.routeName}>{item.name}</Text>
          <Text style={styles.routeDistance}>{item.distance}</Text>
        </View>
        <View style={styles.areasContainer}>
          <Text style={styles.areasLabel}>Areas:</Text>
          <Text style={styles.areasText}>{item.areas.join(", ")}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Route Management</Text>
          <Text style={styles.subtitle}>Assign and manage delivery routes</Text>
        </View>
      </View>

      {/* Statistics Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{totalRoutes}</Text>
          <Text style={styles.statsLabel}>Total Routes</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{totalDrivers}</Text>
          <Text style={styles.statsLabel}>Total Drivers</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{assignedDrivers}</Text>
          <Text style={styles.statsLabel}>Assigned</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{notAssignedDrivers}</Text>
          <Text style={styles.statsLabel}>Available</Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search drivers by name or phone..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === "notAssigned" && styles.activeTab]}
          onPress={() => setActiveTab("notAssigned")}
        >
          <Text style={[styles.tabText, activeTab === "notAssigned" && styles.activeTabText]}>
            Not Assigned ({notAssignedDrivers})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === "assigned" && styles.activeTab]}
          onPress={() => setActiveTab("assigned")}
        >
          <Text style={[styles.tabText, activeTab === "assigned" && styles.activeTabText]}>
            Assigned ({assignedDrivers})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Driver List */}
      <View style={styles.content}>
        <FlatList
          data={displayDrivers}
          renderItem={renderDriverCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {activeTab === "assigned"
                  ? "No drivers have been assigned routes yet"
                  : "All drivers have been assigned routes"}
              </Text>
            </View>
          }
        />
      </View>

      {/* Route Modal */}
      {selectedDriver && (
        <Modal
          visible={showRouteModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => {
            setShowRouteModal(false);
            setSelectedDriver(null);
          }}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Route</Text>
                <Text style={styles.modalSubtitle}>Assign route to {selectedDriver.name}</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => {
                    setShowRouteModal(false);
                    setSelectedDriver(null);
                  }}
                >
                  <Text style={styles.closeButtonText}>×</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={routes}
                renderItem={renderRouteCard}
                keyExtractor={(item) => item.id.toString()}
                style={styles.routeList}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

// You can reuse the same styles from your JS version
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20, backgroundColor: "#FFFFFF" },
  backButton: { marginRight: 16, padding: 8 },
  backButtonText: { fontSize: 28, color: "#374151", fontWeight: "300" },
  headerContent: { flex: 1 },
  title: { fontSize: 24, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#6B7280" },
  statsContainer: { flexDirection: "row", paddingHorizontal: 24, paddingVertical: 16, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  statsCard: { flex: 1, backgroundColor: "#F8FAFC", borderRadius: 12, padding: 16, marginHorizontal: 4, alignItems: "center", borderWidth: 1, borderColor: "#E2E8F0" },
  statsNumber: { fontSize: 24, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  statsLabel: { fontSize: 12, color: "#64748B", fontWeight: "500", textAlign: "center" },
  searchContainer: { paddingHorizontal: 24, paddingVertical: 16, backgroundColor: "#FFFFFF" },
  searchInput: { height: 44, borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 12, paddingHorizontal: 16, fontSize: 16, backgroundColor: "#F9FAFB" },
  tabContainer: { flexDirection: "row", paddingHorizontal: 24, paddingVertical: 16, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  tabButton: { flex: 1, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8, marginHorizontal: 4, backgroundColor: "#F3F4F6" },
  activeTab: { backgroundColor: "#6366F1" },
  tabText: { fontSize: 14, fontWeight: "600", color: "#6B7280", textAlign: "center" },
  activeTabText: { color: "#FFFFFF" },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 16 },
  listContainer: { paddingBottom: 20 },
  driverCard: { backgroundColor: "#FFFFFF", borderRadius: 12, marginBottom: 12, flexDirection: "row", alignItems: "center", padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  driverInfo: { flex: 1 },
  driverHeader: { marginBottom: 8 },
  driverNameContainer: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  driverName: { fontSize: 16, fontWeight: "600", color: "#1F2937", marginRight: 12 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
  statusText: { fontSize: 10, fontWeight: "600", color: "#FFFFFF" },
  driverPhone: { fontSize: 14, color: "#6B7280" },
  routeInfo: { flexDirection: "row", alignItems: "center" },
  routeLabel: { fontSize: 14, color: "#6B7280", marginRight: 8 },
  routeValue: { fontSize: 14, fontWeight: "500", color: "#1F2937" },
  removeButton: { backgroundColor: "#EF4444", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6, marginLeft: 12 },
  removeButtonText: { color: "#FFFFFF", fontSize: 12, fontWeight: "600" },
  arrow: { marginLeft: 12 },
  arrowText: { fontSize: 20, color: "#D1D5DB" },
  emptyContainer: { padding: 40, alignItems: "center" },
  emptyText: { fontSize: 16, color: "#9CA3AF", textAlign: "center" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0, 0, 0, 0.5)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#FFFFFF", borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: "80%" },
  modalHeader: { padding: 24, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", position: "relative" },
  modalTitle: { fontSize: 20, fontWeight: "700", color: "#1F2937", marginBottom: 4 },
  modalSubtitle: { fontSize: 14, color: "#6B7280" },
  closeButton: { position: "absolute", right: 24, top: 24, padding: 4 },
  closeButtonText: { fontSize: 24, color: "#9CA3AF" },
  routeList: { padding: 24 },
  routeCard: { backgroundColor: "#F9FAFB", borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: "#E5E7EB" },
  routeCardContent: { padding: 16 },
  routeHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  routeName: { fontSize: 16, fontWeight: "600", color: "#1F2937" },
  routeDistance: { fontSize: 14, fontWeight: "500", color: "#6366F1" },
  areasContainer: { flexDirection: "row", flexWrap: "wrap" },
  areasLabel: { fontSize: 14, color: "#6B7280", marginRight: 8 },
  areasText: { fontSize: 14, color: "#374151", flex: 1 },
});
