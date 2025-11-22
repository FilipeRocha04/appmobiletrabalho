import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';
import QuantitySelector from './QuantitySelector';

export default function ProductCard({ item, onAdd, quantity, onIncrease, onDecrease, pending, pendingQty=1, onRequestPending, onCancelPending, onIncreasePending, onDecreasePending }){
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
        {pending ? (
          <View style={styles.pendingRow}>
            <QuantitySelector value={pendingQty} onIncrease={onIncreasePending} onDecrease={onDecreasePending} />
            <TouchableOpacity style={styles.cancelButton} onPress={onCancelPending}>
              <Text style={styles.cancelLabel}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        ) : quantity > 0 ? (
          <View style={styles.addWithQtyRow}>
            <QuantitySelector value={quantity} onIncrease={onIncrease} onDecrease={onDecrease} />
            <TouchableOpacity style={styles.addButtonInline} onPress={onRequestPending}>
              <Text style={styles.addLabel}>Adicionar</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.addButton} onPress={onRequestPending}>
            <Text style={styles.addLabel}>Adicionar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection:'row', backgroundColor:'#fff', borderRadius:radius.lg, padding:12, marginBottom:12, elevation:2, shadowColor:'#000', shadowOpacity:0.06, shadowRadius:6 },
  image: { width:90, height:90, borderRadius:12, marginRight:12, backgroundColor:'#eee' },
  body: { flex:1, justifyContent:'space-between' },
  title: { fontSize:16, color: colors.text, fontWeight:'600' },
  price: { color: colors.primary, fontWeight:'700', marginTop:6 },
  addButton: { backgroundColor: colors.accent, paddingVertical:8, paddingHorizontal:12, borderRadius:10, alignSelf:'flex-start' },
  addLabel: { color:'#fff', fontWeight:'600' }
  ,
  pendingRow: { flexDirection: 'row', alignItems: 'center' },
  pendingBadge: { backgroundColor: '#fff0', borderColor: colors.primary, borderWidth:1, paddingVertical:6, paddingHorizontal:10, borderRadius:8, marginRight:8 },
  pendingText: { color: colors.primary, fontWeight: '700' },
  cancelButton: { backgroundColor: '#ddd', paddingVertical:8, paddingHorizontal:12, borderRadius:10 },
  cancelLabel: { color:'#333', fontWeight:'600' }
  ,
  addWithQtyRow: { flexDirection: 'row', alignItems: 'center' },
  addButtonInline: { backgroundColor: colors.accent, paddingVertical:8, paddingHorizontal:12, borderRadius:10, marginLeft:12 }
});