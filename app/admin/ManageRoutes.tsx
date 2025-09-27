import { useNavigation } from '@react-navigation/native';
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

type Route = {
  id: number;
  name: string;
  from: string;
  to: string;
  distance: string;
  createdAt: string;
};

type CustomInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  required?: boolean;
  icon?: string;
};

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
};

// Custom Input Component
const CustomInput: React.FC<CustomInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  required = false,
  icon,
}) => (
  <View style={styles.inputGroup}>
    <Text style={styles.inputLabel}>
      {label} {required && <Text style={styles.required}>*</Text>}
    </Text>
    <View style={styles.inputContainer}>
      {icon && <Text style={styles.inputIcon}>{icon}</Text>}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  </View>
);

// Custom Button Component
const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
}) => {
  const buttonStyle = variant === 'primary' ? styles.primaryButton : styles.secondaryButton;
  const textStyle = variant === 'primary' ? styles.primaryButtonText : styles.secondaryButtonText;

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle, loading && styles.disabledButton]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, textStyle]}>
        {loading ? 'Adding...' : title}
      </Text>
    </TouchableOpacity>
  );
};

// Routes Count Card with Map Background
const RoutesCountCard: React.FC<{ 
  count: number; 
  onPress: () => void;
}> = ({ count, onPress }) => (
  
<TouchableOpacity style={styles.countCard} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.networkBackground}>
      {/* Network nodes */}
      <View style={[styles.node, { top: 10, left: 15 }]} />
      <View style={[styles.node, { top: 25, left: 50 }]} />
      <View style={[styles.node, { top: 45, left: 25 }]} />
      <View style={[styles.node, { top: 35, right: 20 }]} />
      <View style={[styles.node, { top: 55, right: 45 }]} />
      
      {/* Connection lines */}
      <View style={styles.connection1} />
      <View style={styles.connection2} />
      <View style={styles.connection3} />
      <View style={styles.connection4} />
      <View style={styles.connection5} />
      
      {/* Pulse animations would go here */}
      <View style={[styles.pulse, { top: 25, left: 50 }]} />
    </View>

    <View style={styles.countCardContent}>
      <Text style={styles.countCardIcon}>🗺️</Text>
      <Text style={styles.countCardNumber}>{count}</Text>
      <Text style={styles.countCardLabel}>Total Routes</Text>
      <Text style={styles.countCardSubtitle}>Tap to view all routes</Text>
    </View>

    <View style={styles.navigationArrow}>
      <Text style={styles.navigationArrowText}>→</Text>
    </View>
</TouchableOpacity>
);

export default function ManageRoutes({ route }: { route?: any }) {
  const navigation = useNavigation<any>();
  const [routeName, setRouteName] = useState('');
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [distance, setDistance] = useState('');
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingRoute, setEditingRoute] = useState<Route | null>(null);

  useEffect(() => {
    if (route?.params?.editRoute) {
      const editRoute = route.params.editRoute;
      setRouteName(editRoute.name);
      setFromLocation(editRoute.from);
      setToLocation(editRoute.to);
      setDistance(editRoute.distance === 'Not specified' ? '' : editRoute.distance);
      setEditingRoute(editRoute);
    }
  }, [route?.params?.editRoute]);

  useEffect(() => {
    if (route?.params?.routes) {
      setRoutes(route.params.routes);
    }
  }, [route?.params?.routes]);

  const validateForm = () => {
    if (!routeName.trim() || !fromLocation.trim() || !toLocation.trim()) {
      Alert.alert('Validation Error', 'Please fill Route Name, From Location, and To Location fields.');
      return false;
    }
    return true;
  };

  const handleAddRoute = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (editingRoute) {
        const updatedRoute: Route = {
          ...editingRoute,
          name: routeName.trim(),
          from: fromLocation.trim(),
          to: toLocation.trim(),
          distance: distance.trim() || 'Not specified',
        };

        const updatedRoutes = routes.map(r => r.id === editingRoute.id ? updatedRoute : r);
        setRoutes(updatedRoutes);
        setEditingRoute(null);
        Alert.alert('Success', 'Route has been updated successfully!');
      } else {
        const newRoute: Route = {
          id: Date.now(),
          name: routeName.trim(),
          from: fromLocation.trim(),
          to: toLocation.trim(),
          distance: distance.trim() || 'Not specified',
          createdAt: new Date().toLocaleDateString(),
        };
        setRoutes([...routes, newRoute]);
        Alert.alert('Success', 'Route has been added successfully!');
      }

      setRouteName('');
      setFromLocation('');
      setToLocation('');
      setDistance('');
    } catch (error) {
      Alert.alert('Error', `Failed to ${editingRoute ? 'update' : 'add'} route.`);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingRoute(null);
    setRouteName('');
    setFromLocation('');
    setToLocation('');
    setDistance('');
  };

  const handleViewAllRoutes = () => {
    navigation.navigate('admin/ViewAllRoutes', { routes });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Manage Routes</Text>
          <Text style={styles.subtitle}>Add and manage transportation routes</Text>
        </View>
      </View>
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {editingRoute ? '✏️ Edit Route' : '➕ Add New Route'}
          </Text>
          <View style={styles.sectionContent}>
            <CustomInput
              label="Route Name"
              placeholder="Enter route name"
              value={routeName}
              onChangeText={setRouteName}
              icon="🛣️"
              required
            />
            <CustomInput
              label="From Location"
              placeholder="Enter starting location"
              value={fromLocation}
              onChangeText={setFromLocation}
              icon="📍"
              required
            />
            <CustomInput
              label="To Location"
              placeholder="Enter destination location"
              value={toLocation}
              onChangeText={setToLocation}
              icon="🎯"
              required
            />
            <CustomInput
              label="Distance (Optional)"
              placeholder="e.g., 25 km"
              value={distance}
              onChangeText={setDistance}
              icon="📏"
            />
            <View style={styles.addButtonContainer}>
              <CustomButton
                title={editingRoute ? "Update Route" : "Add Route"}
                onPress={handleAddRoute}
                variant="primary"
                loading={loading}
              />
              {editingRoute && (
                <View style={styles.cancelButtonContainer}>
                  <CustomButton
                    title="Cancel Edit"
                    onPress={handleCancelEdit}
                    variant="secondary"
                  />
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Route Statistics</Text>
          <RoutesCountCard 
            count={routes.length} 
            onPress={handleViewAllRoutes}
          />
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  headerContent: { flex: 1 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  content: { paddingHorizontal: 20, flex: 1 },
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#111827', marginBottom: 12 },
  sectionContent: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 4 },
  required: { color: '#EF4444' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#F9FAFB' },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 14, color: '#111827' },
  addButtonContainer: { marginTop: 12 },
  cancelButtonContainer: { marginTop: 8 },
  button: { paddingVertical: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  primaryButton: { backgroundColor: '#2563EB' },
  secondaryButton: { backgroundColor: '#E5E7EB' },
  disabledButton: { opacity: 0.6 },
  buttonText: { fontSize: 16, fontWeight: '600' },
  primaryButtonText: { color: '#FFFFFF' },
  secondaryButtonText: { color: '#111827' },
  networkBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#F1F5F9',
    opacity: 0.5,
  },
  node: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3B82F6',
  },
  connection1: {
    position: 'absolute',
    top: 13,
    left: 18,
    width: 35,
    height: 1,
    backgroundColor: '#CBD5E1',
    transform: [{ rotate: '15deg' }],
  },
  connection2: {
    position: 'absolute',
    top: 28,
    left: 53,
    width: 25,
    height: 1,
    backgroundColor: '#CBD5E1',
    transform: [{ rotate: '-20deg' }],
  },
  connection3: {
    position: 'absolute',
    top: 48,
    left: 28,
    width: 30,
    height: 1,
    backgroundColor: '#CBD5E1',
    transform: [{ rotate: '45deg' }],
  },
  connection4: {
    position: 'absolute',
    top: 38,
    right: 23,
    width: 20,
    height: 1,
    backgroundColor: '#CBD5E1',
    transform: [{ rotate: '60deg' }],
  },
  connection5: {
    position: 'absolute',
    top: 45,
    right: 35,
    width: 15,
    height: 1,
    backgroundColor: '#CBD5E1',
    transform: [{ rotate: '-30deg' }],
  },
  pulse: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3B82F6',
    opacity: 0.3,
  },
  countCard: { 
    marginTop: 12, 
    borderRadius: 12, 
    backgroundColor: '#ffffff', 
    overflow: 'hidden', 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 1 }, 
    shadowOpacity: 0.05, 
    shadowRadius: 4, 
    padding: 16, 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#3B82F6',
    opacity: 0.08,
    borderRadius: 8,
  },
  floatingIcon: {
    position: 'absolute',
    fontSize: 14,
    opacity: 0.4,
  },

  // Common styles
  countCardContent: {
    flex: 1,
    zIndex: 2,
  },
  navigationArrow: {
    zIndex: 2,
  },
  //pBackground: { flex: 1, height: 180, borderRadius: 12, backgroundColor: '#E0F2FE', position: 'relative', marginRight: 12 },
  roadLine: { position: 'absolute', left: '50%', width: 2, height: 40, backgroundColor: '#60A5FA', transform: [{ translateX: -1 }] },
  mapMarker: { position: 'absolute', width: 12, height: 12, borderRadius: 6, backgroundColor: '#2563EB' },
  routeLine: { position: 'absolute', top: '50%', left: 0, right: 0, height: 2, backgroundColor: '#93C5FD' },
  //vigationArrow: { justifyContent: 'center', alignItems: 'center', marginLeft: 12 },
  navigationArrowText: { fontSize: 24, color: '#2563EB' },
  //untCardContent: { flex: 1, alignItems: 'center' },
  countCardIcon: { fontSize: 32 },
  countCardNumber: { fontSize: 28, fontWeight: '700', color: '#111827', marginTop: 4 },
  countCardLabel: { fontSize: 14, fontWeight: '500', color: '#6B7280', marginTop: 2 },
  countCardSubtitle: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  bottomSpacing: { height: 60 },
});
