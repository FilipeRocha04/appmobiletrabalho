import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import TotalFooter from '../components/TotalFooter';
import { colors } from '../theme';

const MOCK_CART = [
  { id:'1', title:'Maçã Gala - 1kg', price:4.99, image:'https://via.placeholder.com/100', qty:2 },
  { id:'2', title:'Leite Integral 1L', price:3.49, image:'https://via.placeholder.com/100', qty:1 }
];

export default function CartScreen({ navigation }){
  const [items, setItems] = useState(MOCK_CART);

  const increase = (id) => setItems(it => it.map(i=> i.id===id? {...i, qty:i.qty+1}:i));
  const decrease = (id) => setItems(it => it.map(i=> i.id===id? {...i, qty: Math.max(1, i.qty-1)}:i));
  const remove = (id) => setItems(it => it.filter(i=>i.id!==id));

  const subtotal = items.reduce((s,i)=> s + i.price * i.qty, 0);

  return (
    <View style={{flex:1, backgroundColor:'#F5F5F5'}}>
      {items.length === 0 ? (
        <View style={styles.empty}><Text>Seu carrinho está vazio</Text></View>
      ) : (
        <FlatList
          contentContainerStyle={{padding:16}}
          data={items}
          keyExtractor={i=>i.id}
          renderItem={({item}) => (
            <View style={styles.row}>
              <Image source={{uri:item.image}} style={styles.img} />
              <View style={{flex:1, marginLeft:12}}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
                <View style={{flexDirection:'row', marginTop:8, alignItems:'center'}}>
                  <TouchableOpacity onPress={() => decrease(item.id)} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
                  <Text style={{marginHorizontal:12}}>{item.qty}</Text>
                  <TouchableOpacity onPress={() => increase(item.id)} style={[styles.qtyBtn, {backgroundColor: colors.accent}]}><Text style={{color:'#fff'}}>+</Text></TouchableOpacity>
                  <TouchableOpacity onPress={() => remove(item.id)} style={{marginLeft:16}}><Text style={{color: colors.error}}>Remover item</Text></TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      )}
      <TotalFooter subtotal={subtotal} onCheckout={() => navigation.navigate('Checkout')} />
    </View>
  );
}

const styles = StyleSheet.create({ 
  row:{
    flexDirection:'row', 
    backgroundColor:'#fff', 
    padding:12, 
    borderRadius:12,
    marginBottom:12, 
    alignItems:'center'
    }, 
  img:{
    width:64,
    height:64,
    borderRadius:8,
    backgroundColor:'#eee'
    }, 
  title:{
    fontWeight:'600'
  }, 
  price:{
    color:colors.primary, 
    marginTop:4
  }, 
  qtyBtn:{
    width:32,
    height:32,
    borderRadius:8,
    backgroundColor:'#eee',
    alignItems:'center',
    justifyContent:'center'
  }, 
  empty:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
    } 
});























