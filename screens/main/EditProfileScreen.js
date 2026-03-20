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

export default function EditProfileScreen({ navigation }) {
  const { updateProfile, user } = useAppContext();
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [role, setRole] = useState(user?.role || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const validateForm = () => {
    const nextErrors = {};

    if (fullName.trim().length < 3) {
      nextErrors.fullName = "Please enter a display name.";
    }

    if (!emailPattern.test(email.trim().toLowerCase())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (role.trim().length < 3) {
      nextErrors.role = "Please enter a short role title.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSaving(true);
      await updateProfile({
        bio,
        email,
        fullName,
        role,
      });

      Alert.alert("Profile updated", "Your offline profile has been saved.", [
        {
          onPress: () => navigation.goBack(),
          text: "OK",
        },
      ]);
    } catch (error) {
      Alert.alert(
        "Lưu thất bại",
        error?.message || "The updated profile could not be stored."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.subtitle}>
              Update the user data that gets restored from AsyncStorage.
            </Text>

            <CustomTextInput
              error={errors.fullName}
              label="Full name"
              onChangeText={setFullName}
              placeholder="Enter your display name"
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
              error={errors.role}
              label="Role"
              onChangeText={setRole}
              placeholder="Enter your role"
              value={role}
            />

            <CustomTextInput
              error={errors.bio}
              label="Bio"
              multiline
              onChangeText={setBio}
              placeholder="Tell people what you are building (optional)"
              value={bio}
            />

            <TouchableOpacity
              activeOpacity={0.9}
              disabled={isSaving}
              onPress={handleSave}
              style={[
                styles.primaryButton,
                isSaving ? styles.disabledButton : null,
              ]}
            >
              <Text style={styles.primaryButtonText}>
                {isSaving ? "Saving..." : "Save Changes"}
              </Text>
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
    paddingVertical: 24,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
  },
  content: {
    padding: 18,
  },
  disabledButton: {
    opacity: 0.7,
  },
  flex: {
    flex: 1,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#f59e0b",
    borderRadius: 14,
    justifyContent: "center",
    marginTop: 8,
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
  subtitle: {
    color: "#6b7280",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
});
