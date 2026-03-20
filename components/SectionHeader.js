import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SectionHeader({ actionLabel, onPress, title }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel ? (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
          <Text style={styles.actionLabel}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  actionLabel: {
    color: "#f59e0b",
    fontSize: 15,
    fontWeight: "600",
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    color: "#111827",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
});
