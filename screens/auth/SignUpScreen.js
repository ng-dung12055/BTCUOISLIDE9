import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAppContext } from "../../AppContext";
import CustomTextInput from "../../components/CustomTextInput";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUpScreen({ navigation }) {
  const { signUp } = useAppContext();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const nextErrors = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!emailPattern.test(email.trim().toLowerCase())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.trim().length < 6) {
      nextErrors.password = "Password must contain at least 6 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      await signUp({
        email: email.trim().toLowerCase(),
        fullName,
        password,
      });
    } catch (error) {
      Alert.alert(
        "Tạo tài khoản thất bại",
        error?.message || "Không thể tạo và lưu tài khoản lúc này."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>
              Build a local profile and keep it offline with AsyncStorage.
            </Text>

            <CustomTextInput
              error={errors.fullName}
              label="Full name"
              onChangeText={setFullName}
              placeholder="Enter your full name"
              value={fullName}
            />

            <CustomTextInput
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.email}
              keyboardType="email-address"
              label="Email ID"
              onChangeText={setEmail}
              placeholder="Enter your email"
              value={email}
            />

            <CustomTextInput
              error={errors.password}
              label="Password"
              onChangeText={setPassword}
              placeholder="Create a password"
              secureTextEntry
              value={password}
            />

            <TouchableOpacity
              activeOpacity={0.9}
              disabled={isSubmitting}
              onPress={handleSignUp}
              style={[
                styles.primaryButton,
                isSubmitting ? styles.disabledButton : null,
              ]}
            >
              <Text style={styles.primaryButtonText}>
                {isSubmitting ? "Creating..." : "Sign Up"}
              </Text>
            </TouchableOpacity>

            <View style={styles.linkRow}>
              <Text style={styles.linkText}>Already have an account?</Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.navigate("SignIn")}
              >
                <Text style={styles.linkAccent}> Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 28,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
  },
  disabledButton: {
    opacity: 0.7,
  },
  flex: {
    flex: 1,
  },
  linkAccent: {
    color: "#f59e0b",
    fontSize: 16,
    fontWeight: "800",
  },
  linkRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  linkText: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "500",
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#f59e0b",
    borderRadius: 14,
    justifyContent: "center",
    minHeight: 56,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "800",
  },
  safeArea: {
    backgroundColor: "#f7f4ee",
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 22,
  },
  subtitle: {
    color: "#6b7280",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 26,
    textAlign: "center",
  },
  title: {
    color: "#111827",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
  },
});
