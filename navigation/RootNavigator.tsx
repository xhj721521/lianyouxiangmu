import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import VerifyScreen from "../screens/VerifyScreen";
import MainTabs from "./Tabs";
export type RootStackParamList={Login:undefined;Verify:{phone:string};Main:undefined};
const Stack=createNativeStackNavigator<RootStackParamList>();
export default function RootNavigator(){
  return(<Stack.Navigator screenOptions={{headerShown:false}}>
    <Stack.Screen name="Login" component={LoginScreen}/>
    <Stack.Screen name="Verify" component={VerifyScreen}/>
    <Stack.Screen name="Main" component={MainTabs}/>
  </Stack.Navigator>);
}
