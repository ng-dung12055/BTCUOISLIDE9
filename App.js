import React from "react";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { AppProvider } from "./AppContext";
import RootRouter from "./router";

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#f7f4ee",
    border: "#e7dfd3",
    card: "#ffffff",
    primary: "#ff8a00",
    text: "#1f2937",
  },
};

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer theme={navigationTheme}>
        <StatusBar style="dark" />
        <RootRouter />
      </NavigationContainer>
    </AppProvider>
  );
}
