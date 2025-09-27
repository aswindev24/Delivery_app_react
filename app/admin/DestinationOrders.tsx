import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar, 
  FlatList,
  Modal,
  Alert,
  TextInput
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { Picker } from "@react-native-picker/picker";

// Types
type DeliveryBoy = {
  id: number;
  name: string;
  vehicle: string;
  status: "available" | "busy";
  currentLoad: number;
};

type Order = {
  id: number;
  customer: string;
  destination: string;
  items: number;
  dispatchDate: string;
  orderId: string;
};

type RouteParams = {
  destination: string;
  orders?: Order[];
};

// Mock Data
const mockDeliveryBoys: DeliveryBoy[] = [
  { id: 1, name: "Raj Kumar", vehicle: "Bike", status: "available", currentLoad: 2 },
  { id: 2, name: "Suresh Nair", vehicle: "Bike", status: "available", currentLoad: 0 },
  { id: 3, name: "Manoj Pillai", vehicle: "Car", status: "available", currentLoad: 1 },
  { id: 4, name: "Anil Menon", vehicle: "Bike", status: "busy", currentLoad: 4 },
];

const createMockOrders = (): Order[] => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const dayBeforeYesterday = new Date(today);
  dayBeforeYesterday.setDate(dayBeforeYesterday.getDate() - 2);

  return [
    { id: 1001, customer: "Customer A", destination: "Wayanad", items: 3, dispatchDate: today.toISOString().split('T')[0], orderId: "ORD1001" },
    { id: 1002, customer: "Customer B", destination: "Kannur", items: 2, dispatchDate: today.toISOString().split('T')[0], orderId: "ORD1002" },
    { id: 1003, customer: "Customer C", destination: "Wayanad", items: 1, dispatchDate: yesterday.toISOString().split('T')[0], orderId: "ORD1003" },
    { id: 1004, customer: "Customer D", destination: "Kozhikode", items: 4, dispatchDate: yesterday.toISOString().split('T')[0], orderId: "ORD1004" },
    { id: 1005, customer: "Customer E", destination: "Kannur", items: 2, dispatchDate: dayBeforeYesterday.toISOString().split('T')[0], orderId: "ORD1005" },
    { id: 1006, customer: "Customer F", destination: "Malappuram", items: 1, dispatchDate: dayBeforeYesterday.toISOString().split('T')[0], orderId: "ORD1006" },
    { id: 1007, customer: "Customer G", destination: "Wayanad", items: 5, dispatchDate: today.toISOString().split('T')[0], orderId: "ORD1007" },
  ];
};

export default function DestinationOrders() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ params: RouteParams }, "params">>();
  const { destination } = route.params;

  const [allOrders, setAllOrders] = useState<Order[]>(createMockOrders());
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [deliveryBoys, setDeliveryBoys] = useState<DeliveryBoy[]>(mockDeliveryBoys);
  const [selectedOrders, setSelectedOrders] = useState<number[]>([]);
  const [assignModalVisible, setAssignModalVisible] = useState<boolean>(false);
  const [selectedDriver, setSelectedDriver] = useState<DeliveryBoy | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [dateFilter, setDateFilter] = useState<"all" | "today" | "yesterday" | "older">("all");

  // Filter orders based on destination, search, and date
  useEffect(() => {
    let filtered = allOrders.filter(order => order.destination === destination);

    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    switch (dateFilter) {
      case "today":
        filtered = filtered.filter(order => order.dispatchDate === today);
        break;
      case "yesterday":
        filtered = filtered.filter(order => order.dispatchDate === yesterdayStr);
        break;
      case "older":
        filtered = filtered.filter(order => order.dispatchDate < yesterdayStr);
        break;
    }

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(order => 
        order.customer.toLowerCase().includes(query) ||
        order.orderId.toLowerCase().includes(query)
      );
    }

    setFilteredOrders(filtered);
  }, [allOrders, destination, dateFilter, searchQuery]);

  // Initialize selected orders
  useEffect(() => {
    setSelectedOrders(filteredOrders.map(order => order.id));
  }, [filteredOrders]);

  const toggleOrderSelection = (orderId: number) => {
    setSelectedOrders(prev => prev.includes(orderId) ? prev.filter(id => id !== orderId) : [...prev, orderId]);
  };

  const selectAllOrders = () => setSelectedOrders(filteredOrders.map(order => order.id));
  const deselectAllOrders = () => setSelectedOrders([]);

  const handleAssignOrders = () => {
    if (selectedOrders.length === 0) {
      Alert.alert("No Orders Selected", "Please select at least one order to assign.");
      return;
    }
    setAssignModalVisible(true);
  };

  const confirmAssignment = (driver: DeliveryBoy | null) => {
    if (!driver) {
      Alert.alert("No Driver Selected", "Please select a delivery boy.");
      return;
    }

    if (driver.status === "busy") {
      Alert.alert("Driver Busy", `${driver.name} is currently busy. Please select another driver.`);
      return;
    }

    const selectedOrdersData = filteredOrders.filter(order => selectedOrders.includes(order.id));

    Alert.alert(
      "Confirm Assignment",
      `Assign ${selectedOrders.length} order(s) to ${driver.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Assign", 
          onPress: () => {
            Alert.alert(
              "Assignment Successful", 
              `${selectedOrders.length} order(s) assigned to ${driver.name}`
            );
            setAssignModalVisible(false);
            setAllOrders(prev => prev.filter(order => !selectedOrders.includes(order.id)));
            setTimeout(() => navigation.goBack(), 1500);
          }
        }
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";

    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const OrderCard = ({ item }: { item: Order }) => (
    <TouchableOpacity
      style={[styles.orderCard, selectedOrders.includes(item.id) && styles.selectedOrderCard]}
      onPress={() => toggleOrderSelection(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Text style={styles.customerName}>{item.customer}</Text>
          <Text style={styles.orderId}>{item.orderId}</Text>
        </View>
        <View style={styles.selectionIndicator}>
          {selectedOrders.includes(item.id) && <View style={styles.selectedDot} />}
        </View>
      </View>
      <View style={styles.orderDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Items:</Text>
          <Text style={styles.detailValue}>{item.items}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Dispatched:</Text>
          <Text style={styles.detailValue}>{formatDate(item.dispatchDate)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const DriverCard = ({ item }: { item: DeliveryBoy }) => (
    <TouchableOpacity
      style={[
        styles.driverCard,
        selectedDriver?.id === item.id && styles.selectedDriverCard,
        item.status === "busy" && styles.busyDriverCard
      ]}
      onPress={() => item.status !== "busy" && setSelectedDriver(item)}
      disabled={item.status === "busy"}
    >
      <View style={styles.driverInfo}>
        <Text style={styles.driverName}>{item.name}</Text>
        <Text style={styles.driverVehicle}>{item.vehicle}</Text>
        <Text style={[
          styles.driverStatus,
          item.status === "available" ? styles.availableStatus : styles.busyStatus
        ]}>
          {item.status === "available" ? "Available" : "Busy"}
        </Text>
      </View>
      <View style={styles.driverStats}>
        <Text style={styles.loadText}>Current Load: {item.currentLoad}</Text>
        {item.status === "available" && (
          <Text style={styles.capacityText}>Capacity: {5 - item.currentLoad} orders</Text>
        )}
      </View>
      {selectedDriver?.id === item.id && (
        <View style={styles.selectedIndicator}>
          <Text style={styles.selectedText}>✓ Selected</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header & Filters */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerTitle}>
            <Text style={styles.title}>{destination} Orders</Text>
            <Text style={styles.subtitle}>Manage all orders for this destination</Text>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search by customer or order ID"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Date Filter */}
        <View style={styles.filterContainer}>
          <Text style={styles.filterLabel}>Filter by date:</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={dateFilter}
              style={styles.picker}
              dropdownIconColor="#374151"
              onValueChange={(value) => setDateFilter(value)}
            >
              <Picker.Item label="All" value="all" />
              <Picker.Item label="Today" value="today" />
              <Picker.Item label="Yesterday" value="yesterday" />
              <Picker.Item label="Older" value="older" />
            </Picker>
          </View>
        </View>

        <View style={styles.selectionActions}>
          <Text style={styles.selectionText}>{selectedOrders.length} selected</Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.selectAllButton} onPress={selectAllOrders}>
              <Text style={styles.selectAllText}>Select All</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deselectButton} onPress={deselectAllOrders}>
              <Text style={styles.deselectText}>Deselect</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Orders List */}
      <View style={styles.content}>
        {filteredOrders.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No orders found</Text>
            <Text style={styles.emptyStateSubtext}>
              {searchQuery || dateFilter !== "all" ? "Try adjusting your search or filters" : "No orders available for this destination"}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredOrders}
            renderItem={({ item }) => <OrderCard item={item} />}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>

      {/* Assign Orders Button */}
      <View style={styles.actionContainer}>
        <TouchableOpacity 
          style={[styles.assignButton, selectedOrders.length === 0 && styles.assignButtonDisabled]} 
          onPress={handleAssignOrders}
          disabled={selectedOrders.length === 0}
        >
          <Text style={styles.assignButtonText}>Assign Orders</Text>
        </TouchableOpacity>
      </View>

      {/* Assign Modal */}
      <Modal visible={assignModalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Assign Orders</Text>
            <Text style={styles.modalSubtitle}>Select a delivery boy to assign {selectedOrders.length} order(s)</Text>
            
            <FlatList
              data={deliveryBoys}
              renderItem={({ item }) => <DriverCard item={item} />}
              keyExtractor={(item) => item.id.toString()}
              contentContainerStyle={styles.driversListContent}
              style={styles.driversList}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setAssignModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.confirmButton, !selectedDriver && styles.confirmButtonDisabled]} 
                onPress={() => confirmAssignment(selectedDriver)}
                disabled={!selectedDriver}
              >
                <Text style={styles.confirmButtonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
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
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  headerTitle: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "400",
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#374151",
  },
  filterContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginRight: 12,
  },
  pickerContainer: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    height: 50,
    paddingHorizontal: 8,
  },
  picker: {
    color: "#374151",
    height: 50,
    width: "100%",
  },
  selectionActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  selectAllButton: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  selectAllText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  deselectButton: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deselectText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  listContent: {
    paddingBottom: 20,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedOrderCard: {
    borderColor: "#3B82F6",
    backgroundColor: "#F0F7FF",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  orderId: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  selectionIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
  },
  selectedDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#3B82F6",
  },
  orderDetails: {
    marginTop: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 14,
    color: "#1F2937",
    fontWeight: "600",
  },
  actionContainer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  assignButton: {
    backgroundColor: "#10B981",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  assignButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  assignButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6B7280",
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    width: "100%",
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 20,
  },
  driversList: {
    maxHeight: 300,
  },
  driversListContent: {
    paddingBottom: 20,
  },
  driverCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedDriverCard: {
    borderColor: "#10B981",
    backgroundColor: "#F0FDF4",
  },
  busyDriverCard: {
    opacity: 0.6,
  },
  driverInfo: {
    marginBottom: 8,
  },
  driverName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  driverVehicle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
  },
  driverStatus: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  availableStatus: {
    color: "#10B981",
  },
  busyStatus: {
    color: "#EF4444",
  },
  driverStats: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 8,
  },
  loadText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
  },
  capacityText: {
    fontSize: 14,
    color: "#3B82F6",
    fontWeight: "600",
  },
  selectedIndicator: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#10B981",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  selectedText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "600",
  },
  confirmButton: {
    flex: 2,
    backgroundColor: "#10B981",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  confirmButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  confirmButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
