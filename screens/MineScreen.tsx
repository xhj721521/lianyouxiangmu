import React from "react";
import { Text, StyleSheet, ScrollView, View } from "react-native";
export default function MineScreen(){
  return(<ScrollView style={s.wrap} contentContainerStyle={{padding:16}}>
    <Text style={s.h1}>我的</Text>
    <View style={s.card}><Text style={s.txt}>连接钱包 / 充值 / 提现</Text></View>
    <View style={s.card}><Text style={s.txt}>仓库 / 实名认证 / 我的团队 / 邀请 / 设置</Text></View>
  </ScrollView>);
}
const s=StyleSheet.create({wrap:{flex:1,backgroundColor:"#0B0F1A"},h1:{color:"#fff",fontSize:18,fontWeight:"700",marginBottom:12},card:{backgroundColor:"#0F1629",borderRadius:16,padding:16,marginVertical:8,borderWidth:1,borderColor:"#1E2742"},txt:{color:"#9FB3D9"}});
