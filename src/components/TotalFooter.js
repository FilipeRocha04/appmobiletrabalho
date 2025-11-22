import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { colors } from '../theme';

export default function TotalFooter({ subtotal=0, onCheckout }){
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.label}>Total</Text>
        <Text style={styles.total}>R$ {subtotal.toFixed(2)}</Text>
      </View>
      <PrimaryButton label="Finalizar Pedido" onPress={onCheckout} style={{minWidth:160}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:16, backgroundColor:'#fff', borderTopWidth:1, borderColor:'#eee' },
  label: { color:'#777' },
  total: { color: colors.primary, fontSize:18, fontWeight:'700' }
});