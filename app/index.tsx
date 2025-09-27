import React from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar, 
  Dimensions 
} from "react-native";
import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

// Props type for CustomButton
interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  icon?: string;
  disabled?: boolean;
}

// Custom Button Component
const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  icon,
  disabled = false,
}) => {
  const buttonStyles = [
    styles.button,
    variant === "primary" ? styles.primaryButton : styles.secondaryButton,
    disabled && styles.disabledButton,
  ];

  const textStyles = [
    styles.buttonText,
    variant === "primary" ? styles.primaryButtonText : styles.secondaryButtonText,
    disabled && styles.disabledButtonText,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <View style={styles.buttonContent}>
        {icon && <Text style={styles.buttonIcon}>{icon}</Text>}
        <Text style={textStyles}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const Home: React.FC = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

      {/* Background Gradient */}
      <LinearGradient
        colors={["#4F46E5", "#7C3AED", "#EC4899"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.backgroundGradient}
      />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🚚</Text>
        </View>
        <Text style={styles.title}>ADM-Delivery</Text>
        <Text style={styles.subtitle}>Professional Delivery Management System</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.welcomeText}>Welcome!</Text>
          <Text style={styles.descriptionText}>
            Choose your role to access the delivery management platform
          </Text>

          {/* Login Buttons */}
          <View style={styles.buttonContainer}>
            <Link href="/admin/login" asChild>
              <CustomButton
                title="Login as Admin"
                variant="primary"
                icon="👨‍💼"
                onPress={() => {}}
              />
            </Link>

            <CustomButton
              title="Login as Delivery Driver"
              variant="secondary"
              icon="🚗"
              disabled
              onPress={() => {}}
            />

            <Text style={styles.comingSoonText}>
              * Delivery Driver login coming soon
            </Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.featureContainer}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>📊</Text>
            <Text style={styles.featureText}>Analytics</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>🗺️</Text>
            <Text style={styles.featureText}>Live Tracking</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>⚡</Text>
            <Text style={styles.featureText}>Fast Dispatch</Text>
          </View>
        </View>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </View>
  );
};

export default Home;

// Styles (unchanged)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.6,
  },
  header: { alignItems: "center", paddingTop: 80, paddingBottom: 40, paddingHorizontal: 24 },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoEmoji: { fontSize: 48 },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: { fontSize: 16, color: "rgba(255, 255, 255, 0.9)", textAlign: "center", fontWeight: "500", lineHeight: 22 },
  content: { flex: 1, paddingHorizontal: 24, marginTop: -20 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 24, padding: 32, shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 20, elevation: 12 },
  welcomeText: { fontSize: 28, fontWeight: "700", color: "#1F2937", marginBottom: 12, textAlign: "center" },
  descriptionText: { fontSize: 16, color: "#6B7280", textAlign: "center", lineHeight: 24, marginBottom: 32 },
  buttonContainer: { gap: 16 },
  button: { borderRadius: 16, paddingVertical: 16, paddingHorizontal: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  primaryButton: { backgroundColor: "#4F46E5" },
  secondaryButton: { backgroundColor: "#F3F4F6", borderWidth: 2, borderColor: "#D1D5DB" },
  disabledButton: { opacity: 0.5, shadowOpacity: 0, elevation: 0 },
  buttonContent: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  buttonIcon: { fontSize: 20, marginRight: 12 },
  buttonText: { fontSize: 18, fontWeight: "600", textAlign: "center" },
  primaryButtonText: { color: "#FFFFFF" },
  secondaryButtonText: { color: "#4B5563" },
  disabledButtonText: { color: "#9CA3AF" },
  comingSoonText: { fontSize: 12, color: "#9CA3AF", textAlign: "center", fontStyle: "italic", marginTop: 8 },
  footer: { paddingHorizontal: 24, paddingBottom: 40 },
  featureContainer: { flexDirection: "row", justifyContent: "space-around", marginBottom: 24, paddingVertical: 20 },
  feature: { alignItems: "center" },
  featureIcon: { fontSize: 32, marginBottom: 8 },
  featureText: { fontSize: 14, color: "#6B7280", fontWeight: "500" },
  versionText: { textAlign: "center", fontSize: 12, color: "#9CA3AF", fontWeight: "400" },
});
