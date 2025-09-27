// ViewDrivers.tsx
import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  TextInput, 
  Alert,
  StatusBar
} from "react-native";
import { useNavigation } from "@react-navigation/native";

// Driver type
interface Driver {
  id: string;
  fullName: string;
  primaryPhone: string;
  email: string;
  photoUrl: string;
}

// Dummy data (replace with API call)
const dummyDrivers: Driver[] = [
  { id: "1", fullName: "John Doe", primaryPhone: "1234567890", email: "john@example.com", photoUrl: "https://i.pravatar.cc/150?img=1" },
  { id: "2", fullName: "Jane Smith", primaryPhone: "9876543210", email: "jane@example.com", photoUrl: "https://i.pravatar.cc/150?img=2" },
  { id: "3", fullName: "Alex Johnson", primaryPhone: "5555555555", email: "alex@example.com", photoUrl: "https://i.pravatar.cc/150?img=3" },
];

export default function ViewDrivers() {
  const navigation = useNavigation<any>();
  const [drivers, setDrivers] = useState<Driver[]>(dummyDrivers);
  const [search, setSearch] = useState<string>("");

  // Filter drivers based on search input
  const filteredDrivers = drivers.filter(driver =>
    driver.fullName.toLowerCase().includes(search.toLowerCase()) ||
    driver.primaryPhone.includes(search) ||
    driver.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Driver",
      "Are you sure you want to delete this driver?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => {
          setDrivers(prev => prev.filter(d => d.id !== id));
        }}
      ]
    );
  };

  const handleEdit = (driver: Driver) => {
    navigation.navigate("admin/EditDriver", { driver });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <Text style={styles.title}>🚚 View Drivers</Text>
      </View>

      {/* Search / Filter */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, phone, or email"
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredDrivers.map(driver => (
          <View key={driver.id} style={styles.driverCard}>
            <Image source={{ uri: driver.photoUrl }} style={styles.profileImage} />
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{driver.fullName}</Text>
              <Text style={styles.driverDetails}>📱 {driver.primaryPhone}</Text>
              <Text style={styles.driverDetails}>📧 {driver.email}</Text>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.editButton]} 
                onPress={() => handleEdit(driver)}
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.deleteButton]} 
                onPress={() => handleDelete(driver.id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        {filteredDrivers.length === 0 && (
          <Text style={styles.noDataText}>No drivers found.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#F3F4F6" },
  title: { fontSize: 20, fontWeight: "600", color: "#1F2937" },
  searchContainer: { paddingHorizontal: 24, paddingVertical: 12 },
  searchInput: { backgroundColor: "#FFFFFF", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, borderWidth: 1, borderColor: "#E5E7EB", color: "#1F2937", fontSize: 16 },
  listContainer: { paddingHorizontal: 24, paddingBottom: 40 },
  driverCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  profileImage: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  driverInfo: { flex: 1 },
  driverName: { fontSize: 16, fontWeight: "600", color: "#1F2937" },
  driverDetails: { fontSize: 14, color: "#6B7280", marginTop: 2 },
  actionButtons: { flexDirection: "row", gap: 8 },
  button: { borderRadius: 12, paddingVertical: 8, paddingHorizontal: 12, justifyContent: "center", alignItems: "center" },
  editButton: { backgroundColor: "#4F46E5" },
  deleteButton: { backgroundColor: "#EF4444" },
  buttonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
  noDataText: { textAlign: "center", color: "#9CA3AF", fontSize: 16, marginTop: 20 }
});
