import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

// Icon components (replace with vector icons in production)
const DispatchIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>📦</Text>
  </View>
);

const ViewIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>👁️</Text>
  </View>
);

const ReassignIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>🔄</Text>
  </View>
);

const SearchIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>🔍</Text>
  </View>
);

const FilterIcon = () => (
  <View style={styles.iconContainer}>
    <Text style={styles.iconText}>⚙️</Text>
  </View>
);

export default function Dispatch() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Sample data - replace with real data from your API
  const dispatchedOrders = [
    {
      id: "ORD-001",
      customerName: "John Doe",
      address: "123 Main St, Downtown",
      driver: "Mike Johnson",
      status: "in_transit",
      dispatchTime: "09:30 AM",
      estimatedDelivery: "11:00 AM",
      priority: "high",
    },
    {
      id: "ORD-002", 
      customerName: "Sarah Wilson",
      address: "456 Oak Ave, Uptown",
      driver: "David Smith",
      status: "delivered",
      dispatchTime: "08:45 AM",
      estimatedDelivery: "10:15 AM",
      priority: "medium",
    },
    {
      id: "ORD-003",
      customerName: "Robert Brown",
      address: "789 Pine Rd, Suburb",
      driver: "Alex Chen",
      status: "delayed",
      dispatchTime: "07:20 AM",
      estimatedDelivery: "09:00 AM",
      priority: "high",
    },
    {
      id: "ORD-004",
      customerName: "Emily Davis",
      address: "321 Elm St, Central",
      driver: "Lisa Garcia",
      status: "in_transit",
      dispatchTime: "10:15 AM",
      estimatedDelivery: "11:45 AM",
      priority: "low",
    },
  ];

  const handlePress = (action: string) => {
    if (action === "View All Dispatched Orders") {
      // Navigate to ViewAllAssignedOrders page
      router.push("/admin/ViewAllAssignedOrders");
    } else {
      Alert.alert(`${action}`, `You selected ${action}`);
    }
  };

  const handleViewOrder = (orderId: string) => {
    Alert.alert("View Order", `Viewing details for order ${orderId}`);
    // Navigate to order details screen
  };

  const handleReassignOrder = (orderId: string) => {
    Alert.alert(
      "Reassign Order",
      `Reassign order ${orderId} to a different driver?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Reassign", onPress: () => console.log(`Reassigning ${orderId}`) },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_transit": return "#3B82F6";
      case "delivered": return "#10B981";
      case "delayed": return "#EF4444";
      case "pending": return "#F59E0B";
      default: return "#6B7280";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "in_transit": return "In Transit";
      case "delivered": return "Delivered";
      case "delayed": return "Delayed";
      case "pending": return "Pending";
      default: return "Unknown";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "#EF4444";
      case "medium": return "#F59E0B";
      case "low": return "#10B981";
      default: return "#6B7280";
    }
  };

  const filteredOrders = dispatchedOrders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.driver.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === "all" || order.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const filterOptions = [
    { label: "All Orders", value: "all" },
    { label: "In Transit", value: "in_transit" },
    { label: "Delivered", value: "delivered" },
    { label: "Delayed", value: "delayed" },
    { label: "Pending", value: "pending" },
  ];

  const actionItems = [
    {
      title: "View All Assigned Orders",
      subtitle: "Monitor all dispatched deliveries",
      icon: <ViewIcon />,
      action: "View All Dispatched Orders",
      color: "#10B981",
    },
    
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Dispatcc Center</Text>
        <Text style={styles.subtitle}>Manage order dispatches and assignments</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          {actionItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionCard, { borderLeftColor: item.color }]}
              onPress={() => handlePress(item.action)}
              activeOpacity={0.7}
            >
              <View style={styles.actionContent}>
                <View style={[styles.actionIconWrapper, { backgroundColor: `${item.color}15` }]}>
                  {item.icon}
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

        {/* Search and Filter */}
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Current Dispatches</Text>
          <View style={styles.searchContainer}>
            <View style={styles.searchInputContainer}>
              <SearchIcon />
              <TextInput
                style={styles.searchInput}
                placeholder="Search orders, customers, or drivers..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#9CA3AF"
              />
            </View>
            <TouchableOpacity 
              style={styles.filterButton}
              onPress={() => setShowFilterModal(true)}
            >
              <FilterIcon />
            </TouchableOpacity>
          </View>
        </View>

        {/* Orders List */}
        <View style={styles.ordersSection}>
          {filteredOrders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View style={styles.orderInfo}>
                  <Text style={styles.orderId}>{order.id}</Text>
                  <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(order.priority) + '20' }]}>
                    <Text style={[styles.priorityText, { color: getPriorityColor(order.priority) }]}>
                      {order.priority.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                    {getStatusText(order.status)}
                  </Text>
                </View>
              </View>

              <View style={styles.orderDetails}>
                <Text style={styles.customerName}>{order.customerName}</Text>
                <Text style={styles.address}>{order.address}</Text>
                <Text style={styles.driverName}>Driver: {order.driver}</Text>
              </View>

              <View style={styles.orderTiming}>
                <Text style={styles.timingText}>Dispatched: {order.dispatchTime}</Text>
                <Text style={styles.timingText}>ETA: {order.estimatedDelivery}</Text>
              </View>

              <View style={styles.orderActions}>
                <TouchableOpacity 
                  style={styles.viewButton}
                  onPress={() => handleViewOrder(order.id)}
                >
                  <Text style={styles.viewButtonText}>View Details</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.reassignButton}
                  onPress={() => handleReassignOrder(order.id)}
                >
                  <Text style={styles.reassignButtonText}>Reassign</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          
          {filteredOrders.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No orders found</Text>
              <Text style={styles.emptyStateSubtext}>
                {searchQuery ? "Try adjusting your search terms" : "No dispatched orders at the moment"}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <Modal
        visible={showFilterModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter Orders</Text>
            {filterOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.filterOption,
                  selectedFilter === option.value && styles.selectedFilter
                ]}
                onPress={() => {
                  setSelectedFilter(option.value);
                  setShowFilterModal(false);
                }}
              >
                <Text style={[
                  styles.filterOptionText,
                  selectedFilter === option.value && styles.selectedFilterText
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowFilterModal(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    backgroundColor: "#FFFFFF",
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
  content: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },

  // Quick Actions
  quickActionsSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  actionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  actionContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  actionIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  actionTextContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  actionArrow: {
    marginLeft: 12,
  },
  arrowText: {
    fontSize: 24,
    color: "#D1D5DB",
    fontWeight: "300",
  },

  // Search Section
  searchSection: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  searchContainer: {
    flexDirection: "row",
    gap: 12,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
    paddingVertical: 12,
    marginLeft: 12,
  },
  filterButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  // Orders Section
  ordersSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  orderInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  orderId: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: "700",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  orderDetails: {
    marginBottom: 12,
  },
  customerName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
  },
  driverName: {
    fontSize: 14,
    color: "#4F46E5",
    fontWeight: "500",
  },
  orderTiming: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  timingText: {
    fontSize: 12,
    color: "#6B7280",
  },
  orderActions: {
    flexDirection: "row",
    gap: 12,
  },
  viewButton: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  viewButtonText: {
    color: "#4B5563",
    fontSize: 14,
    fontWeight: "600",
  },
  reassignButton: {
    flex: 1,
    backgroundColor: "#FEF3C7",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  reassignButtonText: {
    color: "#D97706",
    fontSize: 14,
    fontWeight: "600",
  },

  // Empty State
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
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

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 20,
    textAlign: "center",
  },
  filterOption: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: "#F9FAFB",
  },
  selectedFilter: {
    backgroundColor: "#4F46E5",
  },
  filterOptionText: {
    fontSize: 16,
    color: "#1F2937",
    fontWeight: "500",
  },
  selectedFilterText: {
    color: "#FFFFFF",
  },
  closeButton: {
    marginTop: 16,
    paddingVertical: 16,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: 16,
    color: "#4B5563",
    fontWeight: "600",
  },

  // Icons
  iconContainer: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    fontSize: 20,
  },
});