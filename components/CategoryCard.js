import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function CategoryCard({ active, item, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={() => onPress(item)}
      style={[styles.card, active ? styles.activeCard : null]}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={[styles.title, active ? styles.activeTitle : null]}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  activeCard: {
    borderColor: "#ff8a00",
    transform: [{ translateY: -2 }],
  },
  activeTitle: {
    color: "#ff8a00",
  },
  card: {
    backgroundColor: "#ffffff",
    borderColor: "#eee5d8",
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 14,
    overflow: "hidden",
    width: 112,
  },
  image: {
    height: 72,
    width: "100%",
  },
  title: {
    color: "#1f2937",
    fontSize: 16,
    fontWeight: "600",
    paddingHorizontal: 10,
    paddingVertical: 12,
    textAlign: "center",
  },
});
