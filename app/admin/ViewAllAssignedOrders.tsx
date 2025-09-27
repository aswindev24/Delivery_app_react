import React, { useState } from "react";
import {
    FlatList,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Types
interface AssignedOrder {
  id: string;
  orderId: string;
  customerName: string;
  deliveryBoy: {
    id: string;
    name: string;
    phone: string;
    vehicle: string;
  };
  assignedDate: string;
  deliveryDate: string;
  status: "assigned" | "picked" | "in_transit" | "delivered" | "cancelled";
  destination: string;
  address: string;
  totalItems: number;
  orderValue: number;
  remainingOrders: number; // Orders left for this delivery boy
}

// Dummy data
const dummyAssignedOrders: AssignedOrder[] = [
  {
    id: "1",
    orderId: "NST001234",
    customerName: "Ahmed Al-Rashid",
    deliveryBoy: {
      id: "DB001",
      name: "Mohammed Khan",
      phone: "+971-50-111-2222",
      vehicle: "Motorcycle"
    },
    assignedDate: "2025-09-27",
    deliveryDate: "2025-09-27",
    status: "assigned",
    destination: "Dubai Marina",
    address: "Marina Walk, Block A, Apt 1205",
    totalItems: 12,
    orderValue: 245.50,
    remainingOrders: 3
  },
  {
    id: "2",
    orderId: "NST001235",
    customerName: "Sarah Johnson",
    deliveryBoy: {
      id: "DB002",
      name: "Raj Patel",
      phone: "+971-55-333-4444",
      vehicle: "Car"
    },
    assignedDate: "2025-09-27",
    deliveryDate: "2025-09-27",
    status: "picked",
    destination: "Business Bay",
    address: "Executive Tower B, Floor 15",
    totalItems: 8,
    orderValue: 189.25,
    remainingOrders: 1
  },
  {
    id: "3",
    orderId: "NST001236",
    customerName: "Fatima Al-Zahra",
    deliveryBoy: {
      id: "DB001",
      name: "Mohammed Khan",
      phone: "+971-50-111-2222",
      vehicle: "Motorcycle"
    },
    assignedDate: "2025-09-27",
    deliveryDate: "2025-09-27",
    status: "in_transit",
    destination: "Jumeirah",
    address: "Villa 23, Street 4B, Jumeirah 1",
    totalItems: 15,
    orderValue: 156.75,
    remainingOrders: 2
  },
  {
    id: "4",
    orderId: "NST001237",
    customerName: "Raj Patel",
    deliveryBoy: {
      id: "DB003",
      name: "Ali Hassan",
      phone: "+971-52-555-6666",
      vehicle: "Motorcycle"
    },
    assignedDate: "2025-09-26",
    deliveryDate: "2025-09-26",
    status: "delivered",
    destination: "Al Barsha",
    address: "The Gardens, Building 3, Apt 704",
    totalItems: 18,
    orderValue: 298.90,
    remainingOrders: 0
  },
  {
    id: "5",
    orderId: "NST001238",
    customerName: "Maria Santos",
    deliveryBoy: {
      id: "DB002",
      name: "Raj Patel",
      phone: "+971-55-333-4444",
      vehicle: "Car"
    },
    assignedDate: "2025-09-26",
    deliveryDate: "2025-09-26",
    status: "delivered",
    destination: "Downtown Dubai",
    address: "Burj Khalifa Boulevard",
    totalItems: 7,
    orderValue: 98.30,
    remainingOrders: 0
  },
  {
    id: "6",
    orderId: "NST001239",
    customerName: "David Smith",
    deliveryBoy: {
      id: "DB004",
      name: "Carlos Rodriguez",
      phone: "+971-58-777-8888",
      vehicle: "Van"
    },
    assignedDate: "2025-09-25",
    deliveryDate: "2025-09-25",
    status: "cancelled",
    destination: "Deira",
    address: "Al Rigga Street, Shop 45",
    totalItems: 5,
    orderValue: 67.80,
    remainingOrders: 2
  }
];

export default function ViewAllAssignedOrders() {
  const [orders, setOrders] = useState<AssignedOrder[]>(dummyAssignedOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<"all" | "today" | "yesterday" | "custom">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "assigned" | "picked" | "in_transit" | "delivered" | "cancelled">("all");
  const [selectedDate, setSelectedDate] = useState<string>("");

  // Get today's and yesterday's dates
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  // Filter orders
  const filteredOrders = orders.filter(order => {
    // Search filter
    const matchesSearch = 
      order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.deliveryBoy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.destination.toLowerCase().includes(searchQuery.toLowerCase());

    // Date filter
    let matchesDate = true;
    if (dateFilter === "today") {
      matchesDate = order.assignedDate === today;
    } else if (dateFilter === "yesterday") {
      matchesDate = order.assignedDate === yesterday;
    } else if (dateFilter === "custom" && selectedDate) {
      matchesDate = order.assignedDate === selectedDate;
    }

    // Status filter
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;

    return matchesSearch && matchesDate && matchesStatus;
  });

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "assigned": return "#F59E0B"; // Orange
      case "picked": return "#3B82F6"; // Blue
      case "in_transit": return "#8B5CF6"; // Purple
      case "delivered": return "#10B981"; // Green
      case "cancelled": return "#EF4444"; // Red
      default: return "#6B7280"; // Gray
    }
  };

  // Get status background color
  const getStatusBgColor = (status: string) => {
    switch (status) {
      case "assigned": return "#FEF3C7";
      case "picked": return "#EFF6FF";
      case "in_transit": return "#F3E8FF";
      case "delivered": return "#ECFDF5";
      case "cancelled": return "#FEF2F2";
      default: return "#F3F4F6";
    }
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderOrderItem = ({ item }: { item: AssignedOrder }) => (
    <View style={styles.orderCard}>
      {/* Order Header */}
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>{item.orderId}</Text>
          <Text style={styles.customerName}>{item.customerName}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(item.status) }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      </View>

      {/* Delivery Boy Info */}
      <View style={styles.deliveryBoySection}>
        <View style={styles.deliveryBoyHeader}>
          <Text style={styles.deliveryBoyName}>🚚 {item.deliveryBoy.name}</Text>
          <Text style={styles.remainingOrders}>
            {item.remainingOrders} order{item.remainingOrders !== 1 ? 's' : ''} left
          </Text>
        </View>
        <View style={styles.deliveryBoyDetails}>
          <Text style={styles.deliveryBoyDetail}>📱 {item.deliveryBoy.phone}</Text>
          <Text style={styles.deliveryBoyDetail}>🚗 {item.deliveryBoy.vehicle}</Text>
        </View>
      </View>

      {/* Order Details */}
      <View style={styles.orderDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Destination:</Text>
          <Text style={styles.detailValue}>{item.destination}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Address:</Text>
          <Text style={styles.detailValue} numberOfLines={1}>{item.address}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Items:</Text>
          <Text style={styles.detailValue}>{item.totalItems} items (R{item.orderValue.toFixed(2)})</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Assigned:</Text>
          <Text style={styles.detailValue}>{formatDate(item.assignedDate)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Delivery:</Text>
          <Text style={styles.detailValue}>{formatDate(item.deliveryDate)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Fixed Header Section */}
      <View style={styles.fixedHeader}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Assigned Orders</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statChip}>
              <Text style={styles.statNumber}>{filteredOrders.length}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={styles.statChip}>
              <Text style={styles.statNumber}>
                {orders.filter(o => o.status === 'assigned' || o.status === 'picked' || o.status === 'in_transit').length}
              </Text>
              <Text style={styles.statLabel}>Active</Text>
            </View>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by order ID, customer, driver, or location..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Text style={styles.clearSearch}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Filters */}
        <View style={styles.filtersSection}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.filtersContainer}
            contentContainerStyle={styles.filtersContent}
          >
            {/* Date Filters */}
            <View style={styles.filterGroup}>
              <Text style={styles.filterLabel}>Date:</Text>
              <View style={styles.filterButtons}>
                {(["all", "today", "yesterday", "custom"] as const).map((filter) => (
                  <TouchableOpacity
                    key={filter}
                    style={[styles.filterButton, dateFilter === filter && styles.filterButtonActive]}
                    onPress={() => setDateFilter(filter)}
                  >
                    <Text style={[styles.filterButtonText, dateFilter === filter && styles.filterButtonTextActive]}>
                      {filter === "all" ? "All" : filter === "today" ? "Today" : filter === "yesterday" ? "Yesterday" : "Custom"}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Status Filters */}
            <View style={styles.filterGroup}>
              <Text style={styles.filterLabel}>Status:</Text>
              <View style={styles.filterButtons}>
                {(["all", "assigned", "picked", "in_transit", "delivered", "cancelled"] as const).map((status) => (
                  <TouchableOpacity
                    key={status}
                    style={[styles.filterButton, statusFilter === status && styles.filterButtonActive]}
                    onPress={() => setStatusFilter(status)}
                  >
                    <Text style={[styles.filterButtonText, statusFilter === status && styles.filterButtonTextActive]}>
                      {status === "all" ? "All" : status.replace('_', ' ')}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Custom Date Input */}
        {dateFilter === "custom" && (
          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.dateInput}
              placeholder="YYYY-MM-DD (e.g., 2025-09-27)"
              value={selectedDate}
              onChangeText={setSelectedDate}
              placeholderTextColor="#9CA3AF"
            />
          </View>
        )}
      </View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Text style={styles.emptyIcon}>📦</Text>
            </View>
            <Text style={styles.emptyText}>No assigned orders found</Text>
            <Text style={styles.emptySubtext}>
              {searchQuery || dateFilter !== "all" || statusFilter !== "all"
                ? "Try adjusting your filters or search terms"
                : "No orders have been assigned to delivery boys yet"}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  fixedHeader: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingBottom: 16,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  statChip: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
    minWidth: 60,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 11,
    color: "#FFFFFF",
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 12,
    color: "#64748B",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#1E293B",
  },
  clearSearch: {
    fontSize: 18,
    color: "#64748B",
    padding: 4,
  },
  filtersSection: {
    paddingBottom: 8,
  },
  filtersContainer: {
    paddingHorizontal: 20,
  },
  filtersContent: {
    paddingRight: 20,
  },
  filterGroup: {
    marginRight: 24,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  filterButtons: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  filterButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 8,
  },
  filterButtonActive: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },
  filterButtonTextActive: {
    color: "#FFFFFF",
  },
  dateInputContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  dateInput: {
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    fontSize: 14,
    color: "#1E293B",
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "700",
    color: "#3B82F6",
    marginBottom: 4,
  },
  customerName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  deliveryBoySection: {
    backgroundColor: "#F8FAFC",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  deliveryBoyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  deliveryBoyName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  remainingOrders: {
    fontSize: 12,
    fontWeight: "600",
    color: "#EF4444",
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  deliveryBoyDetails: {
    flexDirection: "row",
    gap: 16,
  },
  deliveryBoyDetail: {
    fontSize: 13,
    color: "#64748B",
  },
  orderDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailLabel: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "500",
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
    flex: 2,
    textAlign: "right",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    backgroundColor: "#F1F5F9",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyIcon: {
    fontSize: 36,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
  },
});