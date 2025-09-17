import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/RootNavigator";
import "./src/i18n";
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: "#0B0F1A" } };
export default function App(){return(<SafeAreaProvider><NavigationContainer theme={theme}><RootNavigator/></NavigationContainer></SafeAreaProvider>);}
