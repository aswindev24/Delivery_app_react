import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import React from "react";
import {
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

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
      <StatusBar barStyle="light-content" backgroundColor="#1A0B3D" />

      {/* Background Gradient */}
      <LinearGradient
        colors={["#1A0B3D", "#6B46C1", "#8B5CF6"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.backgroundGradient}
      />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🗺️</Text>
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

// Updated Styles with DeepSeek Color Theme
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#1A0B3D" 
  },
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: { 
    alignItems: "center", 
    paddingTop: 80, 
    paddingBottom: 40, 
    paddingHorizontal: 24 
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(10px)",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  logoEmoji: { 
    fontSize: 48 
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
    textAlign: "center",
    textShadowColor: "rgba(139, 92, 246, 0.5)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: { 
    fontSize: 16, 
    color: "rgba(255, 255, 255, 0.8)", 
    textAlign: "center", 
    fontWeight: "500", 
    lineHeight: 22 
  },
  content: { 
    flex: 1, 
    paddingHorizontal: 24, 
    justifyContent: "center" 
  },
  card: { 
    //ckgroundColor: "rgba(240, 233, 233, 0.1)",
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: "rgba(238, 223, 223, 1)",
    backdropFilter: "blur(20px)",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    // elevation: 16,
  },
  welcomeText: { 
    fontSize: 28, 
    fontWeight: "700", 
    color: "#FFFFFF", 
    marginBottom: 12, 
    textAlign: "center" 
  },
  descriptionText: { 
    fontSize: 16, 
    color: "rgba(255, 255, 255, 0.8)", 
    textAlign: "center", 
    lineHeight: 24, 
    marginBottom: 32 
  },
  buttonContainer: { 
    gap: 16 
  },
  button: { 
    borderRadius: 16, 
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderWidth: 1,
  },
  primaryButton: { 
    backgroundColor: "#8B5CF6",
    borderColor: "rgba(241, 234, 234, 1)",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  secondaryButton: { 
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  disabledButton: { 
    opacity: 0.5, 
    shadowOpacity: 0, 
    elevation: 0 
  },
  buttonContent: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "center" 
  },
  buttonIcon: { 
    fontSize: 20, 
    marginRight: 12 
  },
  buttonText: { 
    fontSize: 18, 
    fontWeight: "600", 
    textAlign: "center" 
  },
  primaryButtonText: { 
    color: "#FFFFFF" 
  },
  secondaryButtonText: { 
    color: "rgba(255, 255, 255, 0.9)" 
  },
  disabledButtonText: { 
    color: "rgba(255, 255, 255, 0.5)" 
  },
  comingSoonText: { 
    fontSize: 12, 
    color: "rgba(255, 255, 255, 0.6)", 
    textAlign: "center", 
    fontStyle: "italic", 
    marginTop: 8 
  },
  footer: { 
    paddingHorizontal: 24, 
    paddingBottom: 40,
    
  },
  featureContainer: { 
    
    flexDirection: "row", 
    justifyContent: "space-around", 
    marginBottom: 24, 
    paddingVertical: 20,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 254, 254, 0.4)",
  },
  feature: { 
    alignItems: "center" 
  },
  featureIcon: { 
    fontSize: 32, 
    marginBottom: 8 
  },
  featureText: { 
    fontSize: 14, 
    color: "rgba(255, 255, 255, 0.8)", 
    fontWeight: "500" 
  },
  versionText: { 
    textAlign: "center", 
    fontSize: 12, 
    color: "rgba(255, 255, 255, 0.6)", 
    fontWeight: "400" 
  },
});