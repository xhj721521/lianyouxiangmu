import React from "react";
import { Text, StyleSheet, ScrollView, View } from "react-native";
export default function ExploreScreen(){
  return(<ScrollView style={s.wrap} contentContainerStyle={{padding:16}}>
    <Text style={s.h1}>探索 · 地图</Text>
    <View style={s.card}><Text style={s.txt}>个人地图 × 6（点开花动效）</Text></View>
    <View style={s.card}><Text style={s.txt}>团队地图 × 4（点开花动效）</Text></View>
  </ScrollView>);
}
const s=StyleSheet.create({wrap:{flex:1,backgroundColor:"#0B0F1A"},h1:{color:"#fff",fontSize:18,fontWeight:"700",marginBottom:12},card:{backgroundColor:"#0F1629",borderRadius:16,padding:16,marginVertical:8,borderWidth:1,borderColor:"#1E2742"},txt:{color:"#9FB3D9"}});
