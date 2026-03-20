import React from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function IconButton({
  backgroundColor,
  borderColor,
  disabled = false,
  iconColor,
  iconName,
  onPress,
  textColor,
  title,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor,
          borderColor,
          opacity: disabled ? 0.7 : 1,
        },
      ]}
    >
      <MaterialCommunityIcons color={iconColor} name={iconName} size={21} />
      <Text
        adjustsFontSizeToFit
        minimumFontScale={0.85}
        numberOfLines={1}
        style={[styles.title, { color: textColor }]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    minHeight: 54,
    paddingHorizontal: 12,
  },
  title: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 10,
  },
});
