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
import { useNavigation, NavigationProp } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";

// Types
type RootStackParamList = {
  AddDeliveryBoy: undefined;
  AdminHome: undefined;
};

type CustomInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "default" | "email-address" | "phone-pad" | "number-pad";
  multiline?: boolean;
  required?: boolean;
  icon?: string;
};

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  loading?: boolean;
};

type FormData = {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  photoUrl: string;
  primaryPhone: string;
  alternatePhone: string;
  email: string;
  address: string;
  joiningDate: string;
  shiftTimings: string;
  bankAccount: string;
  ifscCode: string;
  bankBranch: string;
};

// Custom Input Component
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

// Custom Button Component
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

export default function AddDeliveryBoy() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [loading, setLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    dateOfBirth: "",
    gender: "",
    photoUrl: "",
    primaryPhone: "",
    alternatePhone: "",
    email: "",
    address: "",
    joiningDate: "",
    shiftTimings: "",
    bankAccount: "",
    ifscCode: "",
    bankBranch: "",
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);

  const updateFormData = (field: keyof FormData, value: string) => {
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

    let result = await ImagePicker.launchImageLibraryAsync({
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

  const validateForm = () => {
    const requiredFields: (keyof FormData)[] = [
      "fullName",
      "primaryPhone",
      "email",
      "address",
    ];
    for (let field of requiredFields) {
      if (!formData[field].trim()) {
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
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate API call

      Alert.alert("Success", "Delivery driver has been added successfully!", [
        {
          text: "Add Another",
          onPress: () => {
            setFormData({
              fullName: "",
              dateOfBirth: "",
              gender: "",
              photoUrl: "",
              primaryPhone: "",
              alternatePhone: "",
              email: "",
              address: "",
              joiningDate: "",
              shiftTimings: "",
              bankAccount: "",
              ifscCode: "",
              bankBranch: "",
            });
            setProfileImage(null);
          },
        },
        {
          text: "Go Back",
          onPress: () => navigation.goBack(),
          style: "cancel",
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "Failed to save driver information. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    Alert.alert("Discard Changes", "Are you sure you want to discard all changes?", [
      { text: "Keep Editing", style: "cancel" },
      { text: "Discard", onPress: () => navigation.goBack(), style: "destructive" },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleCancel}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Add New Driver</Text>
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
              value={formData.fullName}
              onChangeText={(value) => updateFormData("fullName", value)}
              icon="👤"
              required
            />
            <CustomInput
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              value={formData.dateOfBirth}
              onChangeText={(value) => updateFormData("dateOfBirth", value)}
              icon="📅"
            />
            <CustomInput
              label="Gender"
              placeholder="Select gender"
              value={formData.gender}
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
              value={formData.primaryPhone}
              onChangeText={(value) => updateFormData("primaryPhone", value)}
              keyboardType="phone-pad"
              icon="📱"
              required
            />
            <CustomInput
              label="Alternate Phone Number"
              placeholder="Enter alternate contact number (Optional)"
              value={formData.alternatePhone}
              onChangeText={(value) => updateFormData("alternatePhone", value)}
              keyboardType="phone-pad"
              icon="☎️"
            />
            <CustomInput
              label="Email Address"
              placeholder="Enter email address"
              value={formData.email}
              onChangeText={(value) => updateFormData("email", value)}
              keyboardType="email-address"
              icon="📧"
              required
            />
            <CustomInput
              label="Home Address"
              placeholder="Enter complete home address"
              value={formData.address}
              onChangeText={(value) => updateFormData("address", value)}
              multiline={true}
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
              value={formData.joiningDate}
              onChangeText={(value) => updateFormData("joiningDate", value)}
              icon="📅"
            />
            <CustomInput
              label="Shift Timings"
              placeholder="e.g., Morning (9AM-5PM)"
              value={formData.shiftTimings}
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
              value={formData.bankAccount}
              onChangeText={(value) => updateFormData("bankAccount", value)}
              keyboardType="number-pad"
              icon="💳"
            />
            <CustomInput
              label="IFSC Code"
              placeholder="Enter IFSC code"
              value={formData.ifscCode}
              onChangeText={(value) => updateFormData("ifscCode", value)}
              icon="🏦"
            />
            <CustomInput
              label="Bank Name & Branch"
              placeholder="Enter bank name and branch details"
              value={formData.bankBranch}
              onChangeText={(value) => updateFormData("bankBranch", value)}
              icon="🏢"
            />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <CustomButton title="Cancel" onPress={handleCancel} variant="secondary" />
          <CustomButton
            title="Save Driver"
            onPress={handleSave}
            variant="primary"
            loading={loading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Styles remain unchanged...
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  backButtonText: { fontSize: 20, color: "#4B5563" },
  title: { fontSize: 20, fontWeight: "600", color: "#1F2937" },
  placeholder: { width: 40 },
  content: { flex: 1, paddingHorizontal: 24 },
  section: { marginTop: 24 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  sectionContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  inputGroup: { marginBottom: 20 },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  required: { color: "#EF4444" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  inputIcon: { fontSize: 16, marginRight: 12 },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
    paddingVertical: 16,
    fontWeight: "500",
  },
  multilineInput: { paddingVertical: 12, textAlignVertical: "top" },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 32,
    paddingBottom: 40,
  },
  button: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryButton: { backgroundColor: "#4F46E5" },
  secondaryButton: {
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },
  disabledButton: { opacity: 0.6 },
  buttonText: { fontSize: 16, fontWeight: "600" },
  primaryButtonText: { color: "#FFFFFF" },
  secondaryButtonText: { color: "#4B5563" },

  // Profile image picker
  photoPicker: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  photoPreview: { width: 120, height: 120, borderRadius: 60 },
  photoPlaceholder: { color: "#9CA3AF", fontSize: 16 },
});
