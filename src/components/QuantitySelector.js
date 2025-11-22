import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

export default function QuantitySelector({ value=0, onIncrease, onDecrease }){
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onDecrease} style={styles.btn}><Text style={styles.btnLabel}>-</Text></TouchableOpacity>
      <Text style={styles.value}>{value}</Text>
      <TouchableOpacity onPress={onIncrease} style={[styles.btn, {backgroundColor: colors.accent}]}><Text style={[styles.btnLabel, {color:'#fff'}]}>+</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection:'row', alignItems:'center' },
  btn: { width:32, height:32, borderRadius:8, backgroundColor:'#eee', alignItems:'center', justifyContent:'center' },
  btnLabel: { fontSize:18 },
  value: { marginHorizontal:12, fontSize:16, fontWeight:'600' }
});