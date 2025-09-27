// ViewAllRoutes.tsx
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// Route type
export interface RouteType {
  id: string;
  name: string;
  from: string;
  to: string;
  distance: string;
  createdAt: string;
  status?: 'active' | 'inactive';
  type?: 'express' | 'local' | 'premium';
}

// Dummy data (replace with API call)
const dummyRoutes: RouteType[] = [
  { 
    id: "1", 
    name: "Express Route A", 
    from: "New York", 
    to: "Boston", 
    distance: "215 km", 
    createdAt: "2025-09-01",
    status: 'active',
    type: 'express'
  },
  { 
    id: "2", 
    name: "Local Route B", 
    from: "Brooklyn", 
    to: "Queens", 
    distance: "25 km", 
    createdAt: "2025-09-05",
    status: 'active',
    type: 'local'
  },
  { 
    id: "3", 
    name: "Premium Route X", 
    from: "Los Angeles", 
    to: "San Francisco", 
    distance: "615 km", 
    createdAt: "2025-09-10",
    status: 'inactive',
    type: 'premium'
  },
  { 
    id: "4", 
    name: "Coastal Express", 
    from: "Miami", 
    to: "Orlando", 
    distance: "350 km", 
    createdAt: "2025-09-15",
    status: 'active',
    type: 'express'
  },
];

export default function ViewAllRoutes() {
  const navigation = useNavigation<any>();
  const [routes, setRoutes] = useState<RouteType[]>(dummyRoutes);
  const [searchQuery, setSearchQuery] = useState('');

  // Safe getter functions
  const getStatus = (item: RouteType) => item.status || 'active';
  const getType = (item: RouteType) => item.type || 'express';

  // Filter routes based on search
  const filteredRoutes = routes.filter(route => 
    route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    route.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
    route.to.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteRoute = (id: string) => {
    Alert.alert(
      "Delete Route",
      "Are you sure you want to delete this route?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setRoutes((prev) => prev.filter((r) => r.id !== id));
          },
        },
      ]
    );
  };

  const handleEditRoute = (routeItem: RouteType) => {
    navigation.navigate("admin/EditRoutes", { route: routeItem });
  };

  // Color helper functions
  const getStatusColor = (status: string) => status === 'active' ? '#059669' : '#DC2626';
  const getStatusBgColor = (status: string) => status === 'active' ? '#ECFDF5' : '#FEF2F2';
  
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'express': return '#2563EB';
      case 'premium': return '#D97706';
      case 'local': return '#7C3AED';
      default: return '#4B5563';
    }
  };

  const getTypeBgColor = (type: string) => {
    switch (type) {
      case 'express': return '#EFF6FF';
      case 'premium': return '#FEF3C7';
      case 'local': return '#F3E8FF';
      default: return '#F3F4F6';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Enhanced Header */}
      <View style={styles.header}>
        <Text style={styles.title}>All Routes</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statChip}>
            <Text style={styles.statNumber}>{filteredRoutes.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statChip}>
            <Text style={styles.statNumber}>{routes.filter(r => getStatus(r) === 'active').length}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search routes..."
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

      <ScrollView 
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredRoutes.map((item) => {
          const status = getStatus(item);
          const type = getType(item);
          
          return (
            <View key={item.id} style={styles.routeCard}>
              {/* Route Header */}
              <View style={styles.routeHeader}>
                <Text style={styles.routeName}>{item.name}</Text>
                <View style={styles.badgeRow}>
                  <View style={[styles.badge, { 
                    backgroundColor: getTypeBgColor(type),
                    borderColor: getTypeColor(type)
                  }]}>
                    <Text style={[styles.badgeText, { color: getTypeColor(type) }]}>
                      {type.toUpperCase()}
                    </Text>
                  </View>
                  <View style={[styles.badge, { 
                    backgroundColor: getStatusBgColor(status),
                    borderColor: getStatusColor(status)
                  }]}>
                    <Text style={[styles.badgeText, { color: getStatusColor(status) }]}>
                      {status.toUpperCase()}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Route Info */}
              <View style={styles.routeInfo}>
                <View style={styles.routeRow}>
                  <View style={styles.routeIcon}>
                    <Text style={styles.iconText}>🚀</Text>
                  </View>
                  <Text style={styles.routeText}>{item.from} → {item.to}</Text>
                </View>
                
                <View style={styles.routeRow}>
                  <View style={styles.routeIcon}>
                    <Text style={styles.iconText}>📏</Text>
                  </View>
                  <Text style={styles.routeText}>Distance: {item.distance}</Text>
                </View>
                
                <View style={styles.routeRow}>
                  <View style={styles.routeIcon}>
                    <Text style={styles.iconText}>📅</Text>
                  </View>
                  <Text style={styles.routeText}>Created: {item.createdAt}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEditRoute(item)}
                >
                  <Text style={styles.editIcon}>✏️</Text>
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteRoute(item.id)}
                >
                  <Text style={styles.deleteIcon}>🗑️</Text>
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        {filteredRoutes.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Text style={styles.emptyIcon}>🛣️</Text>
            </View>
            <Text style={styles.emptyText}>
              {searchQuery ? 'No routes found' : 'No routes available'}
            </Text>
            <Text style={styles.emptySubtext}>
              {searchQuery 
                ? 'Try adjusting your search terms'
                : 'Start by adding your first route'
              }
            </Text>
            {searchQuery && (
              <TouchableOpacity 
                style={styles.emptyActionButton} 
                onPress={() => setSearchQuery('')}
              >
                <Text style={styles.emptyActionText}>Clear Search</Text>
              </TouchableOpacity>
            )}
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
    marginBottom: 20,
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
  listContainer: { 
    paddingHorizontal: 20, 
    paddingBottom: 40 
  },
  routeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  routeName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
    marginRight: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  routeInfo: {
    marginBottom: 16,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  routeIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 14,
  },
  routeText: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 16,
  },
  actionButtons: { 
    flexDirection: "row", 
    gap: 12 
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  editIcon: {
    marginRight: 6,
    fontSize: 14,
  },
  editButtonText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  deleteIcon: {
    marginRight: 6,
    fontSize: 14,
  },
  deleteButtonText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600',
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
    marginBottom: 24,
  },
  emptyActionButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  emptyActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});