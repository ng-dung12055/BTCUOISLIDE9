import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";

export default function HorizontalSectionList({
  contentContainerStyle,
  data,
  emptyMessage = "Nothing to show right now.",
  keyExtractor,
  renderItem,
}) {
  return (
    <FlatList
      contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
      data={data}
      horizontal
      keyExtractor={keyExtractor}
      ListEmptyComponent={<Text style={styles.emptyText}>{emptyMessage}</Text>}
      renderItem={renderItem}
      showsHorizontalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingRight: 8,
  },
  emptyText: {
    color: "#6b7280",
    fontSize: 15,
    paddingVertical: 12,
  },
});
