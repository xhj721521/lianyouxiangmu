import React from "react";
import { Text, StyleSheet, ScrollView, View } from "react-native";
const Item=({title}:{title:string})=>(<View style={s.card}><Text style={s.title}>{title}</Text><Text style={s.sub}>3D 深度卡片 · 进入后播放视频动效</Text></View>);
export default function TrialsScreen(){
  return(<ScrollView style={s.wrap} contentContainerStyle={{padding:16}}>
    <Text style={s.h1}>试炼</Text>
    <Item title="12层妖塔"/><Item title="欢乐大逃杀（5倍）"/><Item title="市场预测（20倍）"/><Item title="电竞&体育竞猜 / ARC 永续"/>
  </ScrollView>);
}
const s=StyleSheet.create({wrap:{flex:1,backgroundColor:"#0B0F1A"},h1:{color:"#fff",fontSize:18,fontWeight:"700",marginBottom:12},card:{backgroundColor:"#0F1629",borderRadius:16,padding:16,marginVertical:8,borderWidth:1,borderColor:"#1E2742"},title:{color:"#E9F1FF",fontSize:16,fontWeight:"700",marginBottom:6},sub:{color:"#7F8DB2",fontSize:12}});
