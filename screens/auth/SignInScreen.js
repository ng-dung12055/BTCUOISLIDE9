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
import IconButton from "../../components/IconButton";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignInScreen({ navigation }) {
  const { signIn } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const nextErrors = {};

    if (!emailPattern.test(email.trim().toLowerCase())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.trim().length < 6) {
      nextErrors.password = "Password must contain at least 6 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSocialPress = (provider) => {
    Alert.alert(
      `${provider} sign in`,
      "This button is prepared for the social login flow in a later lesson."
    );
  };

  const handleSignIn = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      await signIn({
        email: email.trim().toLowerCase(),
        password,
      });
    } catch (error) {
      Alert.alert(
        "Đăng nhập thất bại",
        error?.message || "Không thể đăng nhập lúc này."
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
            <Text style={styles.title}>Sign In</Text>

            <CustomTextInput
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.email}
              keyboardType="email-address"
              label="Email ID"
              onChangeText={setEmail}
              placeholder="Enter your email here!"
              value={email}
            />

            <CustomTextInput
              error={errors.password}
              label="Password"
              onChangeText={setPassword}
              placeholder="Enter your password here!"
              secureTextEntry
              value={password}
            />

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate("ForgotPassword")}
              style={styles.forgotButton}
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              disabled={isSubmitting}
              onPress={handleSignIn}
              style={[
                styles.primaryButton,
                isSubmitting ? styles.disabledButton : null,
              ]}
            >
              <Text style={styles.primaryButtonText}>
                {isSubmitting ? "Signing in..." : "Sign In"}
              </Text>
            </TouchableOpacity>

            <Text style={styles.separatorText}>Or sign in with</Text>

            <View style={styles.socialRow}>
              <IconButton
                backgroundColor="#ffffff"
                borderColor="#d1d5db"
                iconColor="#ea4335"
                iconName="google"
                onPress={() => handleSocialPress("Google")}
                textColor="#1f2937"
                title="Google"
              />
              <View style={styles.socialSpacer} />
              <IconButton
                backgroundColor="#4c6fb5"
                borderColor="#4c6fb5"
                iconColor="#ffffff"
                iconName="facebook"
                onPress={() => handleSocialPress("Facebook")}
                textColor="#ffffff"
                title="Facebook"
              />
            </View>

            <View style={styles.linkRow}>
              <Text style={styles.linkText}>Not yet a member?</Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.navigate("SignUp")}
              >
                <Text style={styles.linkAccent}> Sign Up</Text>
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
    width: "100%",
  },
  disabledButton: {
    opacity: 0.7,
  },
  flex: {
    flex: 1,
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginBottom: 20,
    marginTop: -4,
  },
  forgotText: {
    color: "#f59e0b",
    fontSize: 15,
    fontWeight: "700",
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
  separatorText: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 26,
    textAlign: "center",
  },
  socialRow: {
    flexDirection: "row",
    marginTop: 18,
  },
  socialSpacer: {
    width: 12,
  },
  title: {
    color: "#111827",
    fontSize: 36,
    fontWeight: "800",
    marginBottom: 28,
    textAlign: "center",
  },
});
