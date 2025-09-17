import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
const Card=({title}:{title:string})=>(
  <TouchableOpacity activeOpacity={0.8} style={s.card}>
    <Text style={s.cardTitle}>{title}</Text><Text style={s.cardTag}>SVG/视频占位 · 点击动效</Text>
  </TouchableOpacity>);
export default function HomeScreen(){
  const {t}=useTranslation();
  return(<ScrollView style={s.wrap} contentContainerStyle={{padding:16}}>
    <Text style={s.h1}>{t("welcome")}</Text>
    <View style={s.row}>
      <View style={[s.pill,{flex:1}]}><Text style={s.pillText}>{t("wallet")} · 0.000 ARC</Text></View>
      <View style={[s.pill,{marginLeft:12}]}><Text style={s.pillText}>{t("notice")}</Text></View>
    </View>
    <Card title="排行榜"/><Card title="集市"/><Card title="铸造"/><Card title="理财"/>
  </ScrollView>);
}
const s=StyleSheet.create({wrap:{flex:1,backgroundColor:"#0B0F1A"},h1:{color:"#fff",fontSize:20,fontWeight:"700",marginBottom:12,paddingHorizontal:4},row:{flexDirection:"row",marginBottom:12,paddingHorizontal:4},pill:{backgroundColor:"#10182B",borderRadius:16,paddingVertical:10,paddingHorizontal:12,borderWidth:1,borderColor:"#1E2742"},pillText:{color:"#9FB3D9",fontSize:12},card:{backgroundColor:"#0F1629",borderRadius:16,padding:16,marginVertical:8,borderWidth:1,borderColor:"#1E2742"},cardTitle:{color:"#E9F1FF",fontSize:16,fontWeight:"700",marginBottom:8},cardTag:{color:"#7F8DB2",fontSize:12}});
