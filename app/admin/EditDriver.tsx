// EditDriver.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";

// ---------------------- TYPES ----------------------
type Driver = {
  fullName?: string;
  dateOfBirth?: string;
  gender?: string;
  photoUrl?: string;
  primaryPhone?: string;
  alternatePhone?: string;
  email?: string;
  address?: string;
  joiningDate?: string;
  shiftTimings?: string;
  bankAccount?: string;
  ifscCode?: string;
  bankBranch?: string;
};

type RootStackParamList = {
  EditDriver: { driver: Driver };
  // Add other routes here if needed
};

// ---------------------- CUSTOM INPUT ----------------------
type CustomInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad" | "number-pad";
  multiline?: boolean;
  required?: boolean;
  icon?: string;
};

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = "default",
  multiline = false,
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
        style={[styles.input, multiline && styles.multilineInput]}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
    </View>
  </View>
);

// ---------------------- CUSTOM BUTTON ----------------------
type CustomButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  loading?: boolean;
};

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  loading = false,
}) => {
  const buttonStyle =
    variant === "primary" ? styles.primaryButton : styles.secondaryButton;
  const textStyle =
    variant === "primary" ? styles.primaryButtonText : styles.secondaryButtonText;

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle, loading && styles.disabledButton]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, textStyle]}>
        {loading ? "Saving..." : title}
      </Text>
    </TouchableOpacity>
  );
};

// ---------------------- MAIN COMPONENT ----------------------
export default function EditDriver() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, "EditDriver">>();
  const driver = route.params?.driver;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Driver>({
    fullName: driver?.fullName || "",
    dateOfBirth: driver?.dateOfBirth || "",
    gender: driver?.gender || "",
    photoUrl: driver?.photoUrl || "",
    primaryPhone: driver?.primaryPhone || "",
    alternatePhone: driver?.alternatePhone || "",
    email: driver?.email || "",
    address: driver?.address || "",
    joiningDate: driver?.joiningDate || "",
    shiftTimings: driver?.shiftTimings || "",
    bankAccount: driver?.bankAccount || "",
    ifscCode: driver?.ifscCode || "",
    bankBranch: driver?.bankBranch || "",
  });

  const [profileImage, setProfileImage] = useState<string | null>(
    driver?.photoUrl || null
  );

  const updateFormData = (field: keyof Driver, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "We need access to your photos to upload a profile image."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setProfileImage(uri);
      updateFormData("photoUrl", uri);
    }
  };

  const validateForm = (): boolean => {
    const requiredFields: (keyof Driver)[] = [
      "fullName",
      "primaryPhone",
      "email",
      "address",
    ];
    for (let field of requiredFields) {
      if (!formData[field]?.trim()) {
        Alert.alert(
          "Validation Error",
          `${field
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (str) => str.toUpperCase())} is required`
        );
        return false;
      }
    }
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      Alert.alert("Success", "Driver information has been updated!", [
        { text: "Go Back", onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to update driver information.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    Alert.alert("Discard Changes", "Are you sure?", [
      { text: "Keep Editing", style: "cancel" },
      { text: "Discard", style: "destructive", onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleCancel}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Edit Driver</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👤 Personal Information</Text>
          <View style={styles.sectionContent}>
            <CustomInput
              label="Full Name"
              placeholder="Enter driver's full name"
              value={formData.fullName || ""}
              onChangeText={(value) => updateFormData("fullName", value)}
              icon="👤"
              required
            />
            <CustomInput
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              value={formData.dateOfBirth || ""}
              onChangeText={(value) => updateFormData("dateOfBirth", value)}
              icon="📅"
            />
            <CustomInput
              label="Gender"
              placeholder="Select gender"
              value={formData.gender || ""}
              onChangeText={(value) => updateFormData("gender", value)}
              icon="⚧️"
            />

            {/* Profile Image Picker */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Profile Photo</Text>
              <TouchableOpacity style={styles.photoPicker} onPress={pickImage}>
                {profileImage ? (
                  <Image source={{ uri: profileImage }} style={styles.photoPreview} />
                ) : (
                  <Text style={styles.photoPlaceholder}>📷 Select Photo</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📞 Contact Information</Text>
          <View style={styles.sectionContent}>
            <CustomInput
              label="Primary Phone Number"
              placeholder="Enter primary contact number"
              value={formData.primaryPhone || ""}
              onChangeText={(value) => updateFormData("primaryPhone", value)}
              keyboardType="phone-pad"
              icon="📱"
              required
            />
            <CustomInput
              label="Alternate Phone Number"
              placeholder="Enter alternate contact number (Optional)"
              value={formData.alternatePhone || ""}
              onChangeText={(value) => updateFormData("alternatePhone", value)}
              keyboardType="phone-pad"
              icon="☎️"
            />
            <CustomInput
              label="Email Address"
              placeholder="Enter email address"
              value={formData.email || ""}
              onChangeText={(value) => updateFormData("email", value)}
              keyboardType="email-address"
              icon="📧"
              required
            />
            <CustomInput
              label="Home Address"
              placeholder="Enter complete home address"
              value={formData.address || ""}
              onChangeText={(value) => updateFormData("address", value)}
              multiline
              icon="🏠"
              required
            />
          </View>
        </View>

        {/* Operational Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚙️ Operational Details</Text>
          <View style={styles.sectionContent}>
            <CustomInput
              label="Joining Date"
              placeholder="DD/MM/YYYY"
              value={formData.joiningDate || ""}
              onChangeText={(value) => updateFormData("joiningDate", value)}
              icon="📅"
            />
            <CustomInput
              label="Shift Timings"
              placeholder="e.g., Morning (9AM-5PM)"
              value={formData.shiftTimings || ""}
              onChangeText={(value) => updateFormData("shiftTimings", value)}
              icon="🕒"
            />
          </View>
        </View>

        {/* Bank & Payment Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏦 Bank & Payment Information</Text>
          <View style={styles.sectionContent}>
            <CustomInput
              label="Bank Account Number"
              placeholder="Enter account number"
              value={formData.bankAccount || ""}
              onChangeText={(value) => updateFormData("bankAccount", value)}
              keyboardType="number-pad"
              icon="💳"
            />
            <CustomInput
              label="IFSC Code"
              placeholder="Enter IFSC code"
              value={formData.ifscCode || ""}
              onChangeText={(value) => updateFormData("ifscCode", value)}
              icon="🏦"
            />
            <CustomInput
              label="Bank Name & Branch"
              placeholder="Enter bank name and branch details"
              value={formData.bankBranch || ""}
              onChangeText={(value) => updateFormData("bankBranch", value)}
              icon="🏢"
            />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <CustomButton title="Cancel" onPress={handleCancel} variant="secondary" />
          <CustomButton title="Save Changes" onPress={handleSave} variant="primary" loading={loading} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ---------------------- STYLES ----------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#F3F4F6" },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#F3F4F6", justifyContent: "center", alignItems: "center" },
  backButtonText: { fontSize: 20, color: "#4B5563" },
  title: { fontSize: 20, fontWeight: "600", color: "#1F2937" },
  placeholder: { width: 40 },
  content: { flex: 1, paddingHorizontal: 24 },
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#1F2937", marginBottom: 16 },
  sectionContent: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  inputGroup: { marginBottom: 20 },
  inputLabel: { fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 8 },
  required: { color: "#EF4444" },
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#F9FAFB", borderRadius: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: "#E5E7EB" },
  inputIcon: { fontSize: 16, marginRight: 12 },
  input: { flex: 1, fontSize: 16, color: "#1F2937", paddingVertical: 16, fontWeight: "500" },
  multilineInput: { paddingVertical: 12, textAlignVertical: "top" },
  actionButtons: { flexDirection: "row", gap: 12, paddingVertical: 32, paddingBottom: 40 },
  button: { flex: 1, borderRadius: 12, paddingVertical: 16, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  primaryButton: { backgroundColor: "#4F46E5" },
  secondaryButton: { backgroundColor: "#F3F4F6", borderWidth: 1, borderColor: "#D1D5DB" },
  disabledButton: { opacity: 0.6 },
  buttonText: { fontSize: 16, fontWeight: "600" },
  primaryButtonText: { color: "#FFFFFF" },
  secondaryButtonText: { color: "#4B5563" },
  photoPicker: { backgroundColor: "#F3F4F6", borderRadius: 12, height: 120, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB" },
  photoPreview: { width: 120, height: 120, borderRadius: 60 },
  photoPlaceholder: { color: "#9CA3AF", fontSize: 16 },
});
