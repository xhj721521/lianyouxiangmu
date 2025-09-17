import React,{useState} from "react";
import { Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import type { RootStackParamList } from "../navigation/RootNavigator";
export default function LoginScreen(){
  const nav=useNavigation<NativeStackNavigationProp<RootStackParamList>>(); const {t}=useTranslation(); const [phone,setPhone]=useState("");
  return(<KeyboardAvoidingView behavior="padding" style={s.wrap}>
    <Text style={s.brand}>ARC · Chain Game</Text><Text style={s.title}>{t("login_title")}</Text>
    <TextInput placeholder={t("phone_placeholder")} placeholderTextColor="#6C7896" style={s.input} keyboardType="phone-pad" value={phone} onChangeText={setPhone}/>
    <TouchableOpacity style={s.btn} onPress={()=>nav.navigate("Verify",{phone})}><Text style={s.btnText}>{t("get_code")}</Text></TouchableOpacity>
  </KeyboardAvoidingView>);
}
const s=StyleSheet.create({wrap:{flex:1,backgroundColor:"#0B0F1A",padding:24,justifyContent:"center"},brand:{color:"#63F6FF",fontSize:18,marginBottom:12,fontWeight:"600"},title:{color:"#FFF",fontSize:28,marginBottom:24,fontWeight:"700"},input:{backgroundColor:"#11182B",color:"#fff",borderRadius:14,padding:14,borderWidth:1,borderColor:"#1E2742"},btn:{backgroundColor:"#1EE6FF",padding:14,borderRadius:14,marginTop:18},btnText:{textAlign:"center",fontWeight:"700",color:"#04121A"}});
