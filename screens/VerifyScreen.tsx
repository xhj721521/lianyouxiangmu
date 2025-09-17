import React,{useState} from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTranslation } from "react-i18next";
import type { RootStackParamList } from "../navigation/RootNavigator";
export default function VerifyScreen(){
  const nav=useNavigation<NativeStackNavigationProp<RootStackParamList>>(); const {params}=useRoute<any>(); const {t}=useTranslation(); const [code,setCode]=useState("");
  return(<View style={s.wrap}>
    <Text style={s.title}>{t("input_code")}</Text><Text style={s.sub}>{params?.phone||""}</Text>
    <TextInput placeholder="123456" placeholderTextColor="#6C7896" style={s.input} keyboardType="number-pad" value={code} onChangeText={setCode}/>
    <TouchableOpacity style={s.btn} onPress={()=>nav.replace("Main")}><Text style={s.btnText}>{t("confirm")}</Text></TouchableOpacity>
  </View>);
}
const s=StyleSheet.create({wrap:{flex:1,backgroundColor:"#0B0F1A",padding:24,justifyContent:"center"},title:{color:"#FFF",fontSize:24,marginBottom:8,fontWeight:"700"},sub:{color:"#8A99B8",marginBottom:16},input:{backgroundColor:"#11182B",color:"#fff",borderRadius:14,padding:14,borderWidth:1,borderColor:"#1E2742"},btn:{backgroundColor:"#1EE6FF",padding:14,borderRadius:14,marginTop:18},btnText:{textAlign:"center",fontWeight:"700",color:"#04121A"}});
