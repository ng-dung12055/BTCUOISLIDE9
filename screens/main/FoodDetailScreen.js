import React from "react";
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

export default function FoodDetailScreen({ route }) {
  const item = route.params?.item;

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Food item not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: item.image }} style={styles.heroImage} />

        <View style={styles.card}>
          <View style={styles.chipRow}>
            <View style={styles.chip}>
              <Text style={styles.chipText}>{item.deliveryTime}</Text>
            </View>
            {item.discountLabel ? (
              <View style={[styles.chip, styles.discountChip]}>
                <Text style={[styles.chipText, styles.discountChipText]}>
                  {item.discountLabel}
                </Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.subtitle}>Prepared by {item.origin}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${item.price}</Text>
            {item.oldPrice ? (
              <Text style={styles.oldPrice}>${item.oldPrice}</Text>
            ) : null}
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{item.description}</Text>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              Alert.alert("Added", `${item.name} has been added to your order.`)
            }
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Add to Order</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    marginTop: -22,
    padding: 22,
  },
  chip: {
    backgroundColor: "#fff7ed",
    borderRadius: 999,
    marginRight: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 18,
  },
  chipText: {
    color: "#92400e",
    fontSize: 13,
    fontWeight: "700",
  },
  content: {
    paddingBottom: 30,
  },
  description: {
    color: "#4b5563",
    fontSize: 16,
    lineHeight: 26,
    marginTop: 10,
  },
  discountChip: {
    backgroundColor: "#fef2f2",
  },
  discountChipText: {
    color: "#dc2626",
  },
  emptyState: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  emptyTitle: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "700",
  },
  heroImage: {
    height: 320,
    width: "100%",
  },
  oldPrice: {
    color: "#9ca3af",
    fontSize: 18,
    marginLeft: 10,
    textDecorationLine: "line-through",
  },
  price: {
    color: "#111827",
    fontSize: 36,
    fontWeight: "800",
  },
  priceRow: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: 12,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#f59e0b",
    borderRadius: 16,
    justifyContent: "center",
    marginTop: 28,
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
  sectionTitle: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 28,
  },
  subtitle: {
    color: "#6b7280",
    fontSize: 16,
    marginTop: 8,
  },
  title: {
    color: "#111827",
    fontSize: 32,
    fontWeight: "800",
  },
});
