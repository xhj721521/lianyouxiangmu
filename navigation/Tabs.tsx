import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import ExploreScreen from "../screens/ExploreScreen";
import TrialsScreen from "../screens/TrialsScreen";
import MineScreen from "../screens/MineScreen";
import { useTranslation } from "react-i18next";
const Tab=createBottomTabNavigator();
export default function MainTabs(){
  const { t }=useTranslation();
  const tabBarStyle={backgroundColor:"#0F1629",borderTopColor:"#1E2742"};
  return(<Tab.Navigator screenOptions={{headerShown:false,tabBarActiveTintColor:"#63F6FF",tabBarInactiveTintColor:"#8A99B8",tabBarStyle,tabBarLabelStyle:{fontSize:12,marginBottom:4}}}>
    <Tab.Screen name="Home" component={HomeScreen} options={{tabBarLabel:t("home")}}/>
    <Tab.Screen name="Explore" component={ExploreScreen} options={{tabBarLabel:t("explore")}}/>
    <Tab.Screen name="Trials" component={TrialsScreen} options={{tabBarLabel:t("trials")}}/>
    <Tab.Screen name="Mine" component={MineScreen} options={{tabBarLabel:t("mine")}}/>
  </Tab.Navigator>);
}
