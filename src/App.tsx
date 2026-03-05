import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import * as SplashScreen from "expo-splash-screen";
import * as React from "react";
import { Text, useColorScheme, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Navigation from "./navigation";
import { useEffect } from "react";
SplashScreen.preventAutoHideAsync();

export function App() {  
  const colorScheme = useColorScheme();

  const theme = colorScheme === "dark" ? DarkTheme : DefaultTheme;
  useEffect(() => {
    const hideSplashScreen = async () => {
      await SplashScreen.hideAsync();
    };

    hideSplashScreen();
  }, []);
  return (
    <>
      <StatusBar style="auto" />
      <Navigation />
    </>
  );
}
