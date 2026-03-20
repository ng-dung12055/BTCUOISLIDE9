import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function CustomTextInput({
  containerStyle,
  error,
  inputStyle,
  label,
  multiline = false,
  ...props
}) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor="#9ca3af"
        style={[
          styles.input,
          multiline ? styles.multilineInput : null,
          error ? styles.inputError : null,
          inputStyle,
        ]}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 13,
    marginTop: 8,
  },
  input: {
    backgroundColor: "#ffffff",
    borderColor: "#d1d5db",
    borderRadius: 14,
    borderWidth: 1,
    color: "#111827",
    fontSize: 16,
    minHeight: 56,
    paddingHorizontal: 16,
  },
  inputError: {
    borderColor: "#dc2626",
  },
  label: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  multilineInput: {
    minHeight: 120,
    paddingTop: 16,
    textAlignVertical: "top",
  },
});
