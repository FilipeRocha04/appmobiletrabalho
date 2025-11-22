import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, StyleSheet, Alert, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Platform } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { colors } from '../theme';

export default function AddProductModal({ visible, onClose, onSave }){
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if(!visible){
      setName('');
      setPrice('');
    }
  }, [visible]);

  const save = () => {
    if(!name.trim() || !price.trim()) return Alert.alert('Atenção', 'Preencha nome e preço');
    const payload = { name: name.trim(), price: parseFloat(price) };
    if(onSave) onSave(payload);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.backdrop}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.centerWrapper}>
            <View style={styles.sheet}>
            <Text style={styles.title}>Cadastrar novo produto</Text>

            <Text style={styles.label}>Nome</Text>
            <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Ex: Maçã Gala - 1kg" />

            <Text style={styles.label}>Preço</Text>
            <TextInput value={price} onChangeText={setPrice} style={styles.input} placeholder="Ex: 4.99" keyboardType="numeric" />

            <View style={styles.actions}>
              <PrimaryButton label="Cancelar" onPress={onClose} style={[styles.btn, styles.cancel]} />
              <PrimaryButton label="Salvar" onPress={save} style={styles.btn} />
            </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex:1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center' },
  centerWrapper: { width: '100%', alignItems: 'center' },
  sheet: { backgroundColor: '#fff', padding:16, borderRadius:12, width: '92%', maxWidth: 500, maxHeight: '85%' },
  title: { fontSize:18, fontWeight:'700', color: colors.primary, marginBottom:8 },
  label: { marginTop:8, color:'#333', fontWeight:'600' },
  input: { borderWidth:1, borderColor:'#ddd', borderRadius:8, padding:10, marginTop:6 },
  actions: { flexDirection:'row', justifyContent:'flex-end', marginTop:16 },
  btn: { marginLeft:8 },
  cancel: { backgroundColor: '#ccc' }
});
