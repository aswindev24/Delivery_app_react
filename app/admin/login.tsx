// AdminLogin.tsx
import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  Alert, 
  TouchableOpacity, 
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  ActivityIndicator
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient';

// Props for CustomInput
interface CustomInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  icon?: string;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
}

// Custom Input Component
const CustomInput: React.FC<CustomInputProps> = ({ 
  placeholder, 
  value, 
  onChangeText, 
  secureTextEntry = false, 
  icon,
  keyboardType = "default" 
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.inputContainer, isFocused && styles.inputFocused]}>
      {icon && <Text style={styles.inputIcon}>{icon}</Text>}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry && !showPassword}
        keyboardType={keyboardType}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoCapitalize="none"
      />
      {secureTextEntry && (
        <TouchableOpacity
          style={styles.eyeIcon}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Text style={styles.eyeIconText}>{showPassword ? "🙈" : "👁️"}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// Props for CustomButton
interface CustomButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: "primary" | "secondary";
}

// Custom Button Component
const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress, loading = false, variant = "primary" }) => {
  const buttonStyle = variant === "primary" ? styles.primaryButton : styles.secondaryButton;
  const textStyle = variant === "primary" ? styles.primaryButtonText : styles.secondaryButtonText;

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle, loading && styles.buttonDisabled]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" size="small" />
      ) : (
        <Text style={[styles.buttonText, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default function AdminLogin() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!username.trim()) {
      Alert.alert("Validation Error", "Please enter your username");
      return;
    }
    
    if (!password.trim()) {
      Alert.alert("Validation Error", "Please enter your password");
      return;
    }

    setLoading(true);

    try {
      // For Android emulator: use 10.0.2.2
      const response = await fetch("http://192.168.29.249:3001/wp-json/wp/v2/users");
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const users: any[] = await response.json();

      const user = users.find(
        (u) => u.username === username && u.password === password && u.role === "admin"
      );

      if (user) {
        Alert.alert("Login Successful", "Welcome back, Admin!", [
          {
            text: "Continue",
            onPress: () => router.push("/admin/AdminHome"),
          },
        ]);
      } else {
        Alert.alert("Login Failed", "Invalid username or password. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert(
        "Connection Error", 
        "Unable to connect to server. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      "Forgot Password",
      "Please contact your system administrator to reset your password.",
      [{ text: "OK" }]
    );
  };

  const goBack = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
      
      <LinearGradient
        colors={['#4F46E5', '#7C3AED']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.backgroundGradient}
      />

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          
          <View style={styles.logoContainer}>
            <Text style={styles.logoEmoji}>👨‍💼</Text>
          </View>
          
          <Text style={styles.title}>Admin Login</Text>
          <Text style={styles.subtitle}>Sign in to access the admin dashboard</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.card}>
            <Text style={styles.formTitle}>Welcome Back</Text>
            
            <View style={styles.form}>
              <CustomInput
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
                icon="👤"
              />
              
              <CustomInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                icon="🔒"
              />

              <TouchableOpacity 
                style={styles.forgotPassword}
                onPress={handleForgotPassword}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              <CustomButton
                title="Sign In"
                onPress={handleLogin}
                loading={loading}
                variant="primary"
              />
            </View>
          </View>

          <View style={styles.helpSection}>
            <Text style={styles.helpText}>Need help accessing your account?</Text>
            <TouchableOpacity>
              <Text style={styles.contactText}>Contact IT Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  backgroundGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: '60%' },
  scrollContent: { flexGrow: 1 },
  header: { alignItems: 'center', paddingTop: 60, paddingBottom: 40, paddingHorizontal: 24 },
  backButton: { position: 'absolute', top: 60, left: 24, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  backButtonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '600' },
  logoContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  logoEmoji: { fontSize: 40 },
  title: { fontSize: 32, fontWeight: '700', color: '#FFFFFF', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.8)', textAlign: 'center', fontWeight: '400' },
  formContainer: { flex: 1, paddingHorizontal: 24, marginTop: -20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 32, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 20, elevation: 12 },
  formTitle: { fontSize: 24, fontWeight: '700', color: '#1F2937', marginBottom: 24, textAlign: 'center' },
  form: { gap: 20 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 4, borderWidth: 2, borderColor: '#F3F4F6' },
  inputFocused: { borderColor: '#4F46E5', backgroundColor: '#FFFFFF' },
  inputIcon: { fontSize: 20, marginRight: 12 },
  input: { flex: 1, fontSize: 16, color: '#1F2937', paddingVertical: 16, fontWeight: '500' },
  eyeIcon: { padding: 4 },
  eyeIconText: { fontSize: 18 },
  forgotPassword: { alignSelf: 'flex-end', marginTop: -8, marginBottom: 8 },
  forgotPasswordText: { color: '#4F46E5', fontSize: 14, fontWeight: '600' },
  button: { borderRadius: 16, paddingVertical: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  primaryButton: { backgroundColor: '#4F46E5' },
  secondaryButton: { backgroundColor: '#F3F4F6', borderWidth: 1, borderColor: '#D1D5DB' },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { fontSize: 18, fontWeight: '600' },
  primaryButtonText: { color: '#FFFFFF' },
  secondaryButtonText: { color: '#4B5563' },
  helpSection: { alignItems: 'center', paddingTop: 32, paddingBottom: 20 },
  helpText: { fontSize: 14, color: '#6B7280', marginBottom: 8 },
  contactText: { fontSize: 14, color: '#4F46E5', fontWeight: '600' },
});
