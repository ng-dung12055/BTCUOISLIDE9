import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAppContext } from "../../AppContext";

function InfoRow({ iconName, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons color="#ff8a00" name={iconName} size={18} />
      <Text style={styles.infoText}>{value}</Text>
    </View>
  );
}

export default function ProfileScreen({ navigation }) {
  const { signOut, user } = useAppContext();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      Alert.alert(
        "Storage error",
        "The local session could not be cleared from AsyncStorage."
      );
    }
  };

  if (!user) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero} />

        <View style={styles.card}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />

          <Text style={styles.name}>{user.fullName}</Text>
          <Text style={styles.role}>{user.role}</Text>

          <View style={styles.infoCard}>
            <InfoRow iconName="mail-outline" value={user.email} />
            <InfoRow
              iconName="cloud-done-outline"
              value="Profile persisted with AsyncStorage"
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate("EditProfile")}
            style={styles.editButton}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleSignOut}
            style={styles.signOutButton}
          >
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderColor: "#ffffff",
    borderRadius: 56,
    borderWidth: 4,
    height: 112,
    marginTop: -68,
    width: 112,
  },
  card: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 28,
    marginTop: -58,
    paddingBottom: 28,
    paddingHorizontal: 22,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
  },
  content: {
    paddingBottom: 32,
    paddingHorizontal: 18,
  },
  editButton: {
    alignItems: "center",
    alignSelf: "stretch",
    backgroundColor: "#fff7ed",
    borderRadius: 14,
    justifyContent: "center",
    marginTop: 22,
    minHeight: 52,
  },
  editButtonText: {
    color: "#c2410c",
    fontSize: 16,
    fontWeight: "800",
  },
  hero: {
    backgroundColor: "#27b3e7",
    borderRadius: 28,
    height: 180,
  },
  infoCard: {
    alignSelf: "stretch",
    backgroundColor: "#f9fafb",
    borderRadius: 18,
    marginTop: 22,
    padding: 16,
  },
  infoRow: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 12,
  },
  infoText: {
    color: "#374151",
    flex: 1,
    fontSize: 15,
    marginLeft: 10,
  },
  name: {
    color: "#4b5563",
    fontSize: 34,
    fontWeight: "800",
    marginTop: 14,
    textAlign: "center",
  },
  role: {
    color: "#27b3e7",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 8,
  },
  safeArea: {
    backgroundColor: "#f7f4ee",
    flex: 1,
  },
  signOutButton: {
    alignItems: "center",
    backgroundColor: "#f59e0b",
    borderRadius: 14,
    justifyContent: "center",
    marginTop: 14,
    minHeight: 52,
    minWidth: 132,
    paddingHorizontal: 24,
  },
  signOutButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
  },
});
