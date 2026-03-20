import React from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function LoadingScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <ActivityIndicator color="#ff8a00" size="large" />
        <Text style={styles.title}>Restoring your session</Text>
        <Text style={styles.description}>
          AsyncStorage is loading the last signed-in profile.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 24,
    elevation: 2,
    paddingHorizontal: 28,
    paddingVertical: 32,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    width: "84%",
  },
  container: {
    alignItems: "center",
    backgroundColor: "#f7f4ee",
    flex: 1,
    justifyContent: "center",
  },
  description: {
    color: "#6b7280",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    textAlign: "center",
  },
  title: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 18,
  },
});
