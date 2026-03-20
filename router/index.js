import React from "react";
import { useAppContext } from "../AppContext";
import LoadingScreen from "../components/LoadingScreen";
import AuthStackNavigator from "./AuthStackNavigator";
import MainStackNavigator from "./MainStackNavigator";

export default function RootRouter() {
  const { isLoading, isLoggedIn } = useAppContext();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return isLoggedIn ? <MainStackNavigator /> : <AuthStackNavigator />;
}
