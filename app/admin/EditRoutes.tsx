import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

type RouteType = {
  id: number;
  name: string;
  from: string;
  to: string;
  distance: string;
  createdAt: string;
  status?: 'active' | 'inactive';
  type?: 'express' | 'local' | 'premium';
};

export default function EditRoutes() {
  const route = useRoute();
  const navigation = useNavigation();
  const { route: routeData } = route.params as { route: RouteType };

  const [routeName, setRouteName] = useState(routeData.name);
  const [fromLocation, setFromLocation] = useState(routeData.from);
  const [toLocation, setToLocation] = useState(routeData.to);
  const [distance, setDistance] = useState(routeData.distance);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      title: 'Edit Route',
      headerBackTitle: 'Back',
    });
  }, [navigation]);

  const validateForm = () => {
    if (!routeName.trim() || !fromLocation.trim() || !toLocation.trim()) {
      Alert.alert('Validation Error', 'Please fill all required fields.');
      return false;
    }
    return true;
  };

  const handleUpdateRoute = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Here you would typically update the route in your backend
      Alert.alert('Success', 'Route has been updated successfully!');
      
      // Navigate back to ViewAllRoutes with updated data
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to update route. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Edit Route</Text>
          <Text style={styles.subtitle}>Update the route information below</Text>
        </View>

        {/* Route ID Display */}
        <View style={styles.idContainer}>
          <Text style={styles.idLabel}>Route ID:</Text>
          <Text style={styles.idValue}>#{routeData.id}</Text>
        </View>

        {/* Edit Form */}
        <View style={styles.formContainer}>
          {/* Route Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Route Name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter route name"
              value={routeName}
              onChangeText={setRouteName}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* From Location */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              From Location <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter starting location"
              value={fromLocation}
              onChangeText={setFromLocation}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* To Location */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              To Location <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter destination"
              value={toLocation}
              onChangeText={setToLocation}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Distance */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Distance</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 25 km, 15 miles"
              value={distance}
              onChangeText={setDistance}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Original Data Display */}
          <View style={styles.originalData}>
            <Text style={styles.originalDataTitle}>Original Data</Text>
            <View style={styles.originalDataRow}>
              <Text style={styles.originalDataLabel}>Created:</Text>
              <Text style={styles.originalDataValue}>{routeData.createdAt}</Text>
            </View>
            <View style={styles.originalDataRow}>
              <Text style={styles.originalDataLabel}>Status:</Text>
              <Text style={styles.originalDataValue}>{routeData.status || 'active'}</Text>
            </View>
            <View style={styles.originalDataRow}>
              <Text style={styles.originalDataLabel}>Type:</Text>
              <Text style={styles.originalDataValue}>{routeData.type || 'express'}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={handleCancel}
              disabled={loading}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.updateButton, loading && styles.disabledButton]}
              onPress={handleUpdateRoute}
              disabled={loading}
            >
              <Text style={styles.updateButtonText}>
                {loading ? 'Updating...' : 'Update Route'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  idLabel: {
    fontSize: 14,
    color: '#64748B',
    marginRight: 8,
  },
  idValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
  },
  formContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  required: {
    color: '#EF4444',
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1E293B',
  },
  originalData: {
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 24,
  },
  originalDataTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  originalDataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  originalDataLabel: {
    fontSize: 13,
    color: '#64748B',
  },
  originalDataValue: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1E293B',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cancelButtonText: {
    color: '#64748B',
    fontSize: 16,
    fontWeight: '600',
  },
  updateButton: {
    backgroundColor: '#3B82F6',
  },
  disabledButton: {
    opacity: 0.6,
  },
  updateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});