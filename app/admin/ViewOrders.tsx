// ViewOrders.tsx
import React, { useState } from "react";
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Order type
export interface OrderType {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  itemsList: string[];
  totalItems: number;
  orderValue: number;
  dispatchedDate: string;
  estimatedDelivery: string;
  destinationLocation: string;
  deliveryAddress: string;
}

// Dummy data for Nesto Hypermarket orders
const dummyOrders: OrderType[] = [
  {
    id: "1",
    orderNumber: "NST001234",
    customerName: "Ahmed Al-Rashid",
    customerPhone: "+971-50-123-4567",
    itemsList: ["Fresh Vegetables (2kg)", "Dairy Products", "Frozen Items", "Household Cleaners", "Rice & Grains"],
    totalItems: 12,
    orderValue: 245.50,
    dispatchedDate: "2025-09-27",
    estimatedDelivery: "2025-09-27",
    destinationLocation: "Dubai Marina",
    deliveryAddress: "Marina Walk, Block A, Apt 1205, Dubai Marina"
  },
  {
    id: "2",
    orderNumber: "NST001235",
    customerName: "Sarah Johnson",
    customerPhone: "+971-55-987-6543",
    itemsList: ["Electronics", "Books & Stationery", "Personal Care", "Snacks"],
    totalItems: 8,
    orderValue: 189.25,
    dispatchedDate: "2025-09-27",
    estimatedDelivery: "2025-09-27",
    destinationLocation: "Business Bay",
    deliveryAddress: "Executive Tower B, Floor 15, Business Bay, Dubai"
  },
  {
    id: "3",
    orderNumber: "NST001236",
    customerName: "Fatima Al-Zahra",
    customerPhone: "+971-52-456-7890",
    itemsList: ["Baby Products", "Organic Foods", "Pharmacy Items"],
    totalItems: 15,
    orderValue: 156.75,
    dispatchedDate: "2025-09-26",
    estimatedDelivery: "2025-09-26",
    destinationLocation: "Jumeirah",
    deliveryAddress: "Villa 23, Street 4B, Jumeirah 1, Dubai"
  },
  {
    id: "4",
    orderNumber: "NST001237",
    customerName: "Raj Patel",
    customerPhone: "+971-56-789-0123",
    itemsList: ["Fresh Fruits", "Meat & Poultry", "Beverages", "Bakery Items", "Spices", "Cooking Oil", "Pasta", "Cereals"],
    totalItems: 18,
    orderValue: 298.90,
    dispatchedDate: "2025-09-25",
    estimatedDelivery: "2025-09-25",
    destinationLocation: "Al Barsha",
    deliveryAddress: "The Gardens, Building 3, Apt 704, Al Barsha South"
  },
  {
    id: "5",
    orderNumber: "NST001238",
    customerName: "Maria Santos",
    customerPhone: "+971-58-234-5678",
    itemsList: ["Cleaning Supplies", "Toiletries", "Kitchen Utensils"],
    totalItems: 7,
    orderValue: 98.30,
    dispatchedDate: "2025-09-24",
    estimatedDelivery: "2025-09-24",
    destinationLocation: "Downtown Dubai",
    deliveryAddress: "Burj Khalifa Boulevard, Downtown Dubai"
  }
];

export default function ViewOrders() {
  const [orders, setOrders] = useState<OrderType[]>(dummyOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'select'>('all');
  const [selectedDate, setSelectedDate] = useState<string>('');

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Filter orders based on search and date
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.destinationLocation.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesDate = true;
    if (dateFilter === 'today') {
      matchesDate = order.dispatchedDate === today;
    } else if (dateFilter === 'select' && selectedDate) {
      matchesDate = order.dispatchedDate === selectedDate;
    }
    
    return matchesSearch && matchesDate;
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Nesto Orders</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statChip}>
            <Text style={styles.statNumber}>{filteredOrders.length}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search orders..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#9CA3AF"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearSearch}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Date Filters */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.filterButton, dateFilter === 'all' && styles.filterButtonActive]}
            onPress={() => setDateFilter('all')}
          >
            <Text style={[styles.filterButtonText, dateFilter === 'all' && styles.filterButtonTextActive]}>
              All Orders
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterButton, dateFilter === 'today' && styles.filterButtonActive]}
            onPress={() => setDateFilter('today')}
          >
            <Text style={[styles.filterButtonText, dateFilter === 'today' && styles.filterButtonTextActive]}>
              Today
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.filterButton, dateFilter === 'select' && styles.filterButtonActive]}
            onPress={() => setDateFilter('select')}
          >
            <Text style={[styles.filterButtonText, dateFilter === 'select' && styles.filterButtonTextActive]}>
              Select Date
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Date Input (shown when 'select' is active) */}
      {dateFilter === 'select' && (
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

      <ScrollView 
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredOrders.map((order) => (
          <View
            key={order.id}
            style={styles.orderCard}
          >
            {/* Order Header */}
            <View style={styles.orderHeader}>
              <Text style={styles.orderNumber}>{order.orderNumber}</Text>
              <Text style={styles.orderValue}>RS:{order.orderValue.toFixed(2)}</Text>
              
            </View>

            {/* Customer Info */}
            <View style={styles.customerSection}>
              <Text style={styles.customerName}>{order.customerName}</Text>
              <Text style={styles.customerPhone}>{order.customerPhone}</Text>
            </View>

            {/* Order Details */}
            <View style={styles.orderDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Items:</Text>
                <Text style={styles.detailValue}>{order.totalItems} items</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Dispatched:</Text>
                <Text style={styles.detailValue}>{order.dispatchedDate}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Delivery:</Text>
                <Text style={styles.detailValue}>{order.estimatedDelivery}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location:</Text>
                <Text style={styles.detailValue}>{order.destinationLocation}</Text>
              </View>
            </View>

            {/* Items Preview */}
            <View style={styles.itemsSection}>
              <Text style={styles.itemsTitle}>Items:</Text>
              <View style={styles.itemsList}>
                {order.itemsList.slice(0, 4).map((item, index) => (
                  <Text key={index} style={styles.itemText}>• {item}</Text>
                ))}
                {order.itemsList.length > 4 && (
                  <Text style={styles.moreItems}>... and {order.itemsList.length - 4} more items</Text>
                )}
              </View>
            </View>

            {/* Delivery Address */}
            <View style={styles.addressSection}>
              <Text style={styles.addressLabel}>Delivery Address:</Text>
              <Text style={styles.addressText}>{order.deliveryAddress}</Text>
            </View>

            {/* Status Indicator */}
            <View style={styles.statusIndicator}>
              <Text style={styles.statusText}>Order Ready for Delivery</Text>
            </View>
          </View>
        ))}

        {filteredOrders.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Text style={styles.emptyIcon}>📦</Text>
            </View>
            <Text style={styles.emptyText}>No orders found</Text>
            <Text style={styles.emptySubtext}>
              {searchQuery || dateFilter !== 'all' 
                ? 'Try adjusting your search or date filter'
                : 'Orders will appear here when dispatched from Nesto'
              }
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F8FAFC" 
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statChip: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 60,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 11,
    color: '#FFFFFF',
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 12,
    color: '#64748B',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1E293B',
  },
  clearSearch: {
    fontSize: 18,
    color: '#64748B',
    padding: 4,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 12,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 12,
  },
  filterButtonActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  dateInputContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  dateInput: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    fontSize: 14,
    color: '#1E293B',
  },
  listContainer: { 
    paddingHorizontal: 20, 
    paddingBottom: 40 
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3B82F6',
  },
  orderValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#059669',
  },
  customerSection: {
    marginBottom: 16,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 14,
    color: '#64748B',
  },
  orderDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
  },
  itemsSection: {
    marginBottom: 16,
  },
  itemsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  itemsList: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
  },
  itemText: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 2,
  },
  moreItems: {
    fontSize: 13,
    color: '#64748B',
    fontStyle: 'italic',
    marginTop: 4,
  },
  addressSection: {
    marginBottom: 16,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  statusIndicator: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#166534',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#F1F5F9',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyIcon: {
    fontSize: 36,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
  },
});