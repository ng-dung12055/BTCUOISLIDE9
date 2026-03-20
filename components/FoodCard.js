import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FoodCard({ item, onPress, showDiscount = false }) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => onPress(item)}
      style={styles.card}
    >
      <View style={styles.imageWrapper}>
        <Image source={{ uri: item.image }} style={styles.image} />
        {showDiscount && item.discountLabel ? (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discountLabel}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.name}>
          {item.name}
        </Text>
        <Text numberOfLines={1} style={styles.origin}>
          By {item.origin}
        </Text>

        <View style={styles.footer}>
          <View style={styles.priceGroup}>
            <Text style={styles.price}>${item.price}</Text>
            {item.oldPrice ? (
              <Text style={styles.oldPrice}>${item.oldPrice}</Text>
            ) : null}
          </View>

          <View style={styles.ratingGroup}>
            <Ionicons color="#f59e0b" name="star" size={14} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    marginRight: 16,
    overflow: "hidden",
    width: 216,
  },
  content: {
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  discountBadge: {
    backgroundColor: "#ef4444",
    borderBottomRightRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
    position: "absolute",
    right: 0,
    top: 0,
  },
  discountText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
  },
  footer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  image: {
    height: 144,
    width: "100%",
  },
  imageWrapper: {
    position: "relative",
  },
  name: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "700",
  },
  oldPrice: {
    color: "#9ca3af",
    fontSize: 13,
    marginLeft: 6,
    textDecorationLine: "line-through",
  },
  origin: {
    color: "#6b7280",
    fontSize: 14,
    marginTop: 6,
  },
  price: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "800",
  },
  priceGroup: {
    alignItems: "flex-end",
    flexDirection: "row",
  },
  ratingGroup: {
    alignItems: "center",
    backgroundColor: "#fff7ed",
    borderRadius: 999,
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  ratingText: {
    color: "#92400e",
    fontSize: 13,
    fontWeight: "700",
    marginLeft: 4,
  },
});
