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
import CustomTextInput from "../../components/CustomTextInput";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!emailPattern.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    Alert.alert(
      "Recovery email prepared",
      `A demo reset link would be sent to ${normalizedEmail}.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.title}>Forgot Password</Text>
            <Text style={styles.description}>
              This screen is ready for the next lesson. For now it validates
              the email input and shows a demo recovery action.
            </Text>

            <CustomTextInput
              autoCapitalize="none"
              autoCorrect={false}
              error={error}
              keyboardType="email-address"
              label="Email ID"
              onChangeText={setEmail}
              placeholder="Enter the email linked to your account"
              value={email}
            />

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={handleSubmit}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>Send Recovery Link</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.goBack()}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryButtonText}>Back to Sign In</Text>
            </TouchableOpacity>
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
  description: {
    color: "#6b7280",
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 24,
  },
  flex: {
    flex: 1,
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
    fontSize: 17,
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
  secondaryButton: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
    minHeight: 44,
  },
  secondaryButtonText: {
    color: "#f59e0b",
    fontSize: 16,
    fontWeight: "700",
  },
  title: {
    color: "#111827",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 10,
  },
});
