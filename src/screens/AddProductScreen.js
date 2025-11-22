import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme';
import { supabase } from '../services/supabase.example';

export default function AddProductScreen({ navigation }){
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const save = async () => {
    if(!name.trim() || !price.trim()) return Alert.alert('Atenção', 'Preencha nome e preço');
    const payload = {
      title: name.trim(),
      price: Number(price) || 0,
      image_url: null,
      is_active: true
    };
    try{
      const res = await supabase.from('products').insert([payload]).select();
      const data = res && (res.data || res);
      const error = res && (res.error || (res.status && res.status >= 400 ? new Error('Insert failed') : null));
      if(error){
        Alert.alert('Erro ao cadastrar', error.message || JSON.stringify(res));
        return;
      }
      Alert.alert('Sucesso', 'Produto cadastrado');
      navigation.goBack();
    }catch(err){
      Alert.alert('Erro ao cadastrar', err.message || JSON.stringify(err));
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastrar novo produto</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Ex: Maçã Gala - 1kg" />

      <Text style={styles.label}>Preço</Text>
      <TextInput value={price} onChangeText={setPrice} style={styles.input} placeholder="Ex: 4.99" keyboardType="numeric" />

      <PrimaryButton label="Salvar" onPress={save} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16, backgroundColor:'#fff' },
  title: { fontSize:20, fontWeight:'700', color: colors.primary, marginBottom:12 },
  label: { marginTop:8, color:'#333', fontWeight:'600' },
  input: { borderWidth:1, borderColor:'#ddd', borderRadius:8, padding:10, marginTop:6 },
  button: { marginTop:18 }
});
