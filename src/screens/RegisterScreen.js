import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import AnimatedInput from '../components/AnimatedInput';
import PrimaryButton from '../components/PrimaryButton';
import { colors, spacing } from '../theme';
import { supabase } from '../services/supabase.example';

export default function RegisterScreen({ navigation }){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if(!name) e.name = 'Campo obrigatório';
    if(!email) e.email = 'Campo obrigatório';
    else if(!/\S+@\S+/.test(email)) e.email = 'Email inválido';
    if(!password) e.password = 'Campo obrigatório';
    else if(password.length < 8) e.password = 'Senha fraca';
    if(confirm !== password) e.confirm = 'Senhas não coincidem';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCreate = () => {
    if(!validate()) return;
    (async () => {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
      if (error) return alert(error.message || 'Erro ao criar conta');
      // after sign up, user typically needs to confirm email depending on Supabase settings
      navigation.replace('Main');
    })();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.title}>Criar Conta</Text>
        <AnimatedInput label="Nome" iconName="person" value={name} onChangeText={setName} error={errors.name} />
        <AnimatedInput label="Email" iconName="email" value={email} onChangeText={setEmail} keyboardType="email-address" error={errors.email} />
        <AnimatedInput label="Senha" iconName="lock" value={password} onChangeText={setPassword} secureTextEntry error={errors.password} />
        <AnimatedInput label="Confirmar Senha" iconName="lock" value={confirm} onChangeText={setConfirm} secureTextEntry error={errors.confirm} />
        <PrimaryButton label="Criar Conta" onPress={handleCreate} style={{marginTop:16}} />
        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{marginTop:12}}>
          <Text style={styles.loginText}>Já tenho conta – Entrar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow:1, 
    justifyContent:'center', 
    alignItems:'center', 
    padding:30, 
    backgroundColor:'#F5F5F5' 
    },
  card: { 
    width:'100%', 
    maxWidth:420, 
    backgroundColor:'#fff', 
    padding:30, 
    borderRadius:16, 
    elevation:3 
    },
  title: { 
    fontSize:20, 
    fontWeight:'700', 
    color: colors.primary, 
    marginBottom:15 
  },
  loginText: {
    color: '#00995D',
    fontWeight: '500',
    textAlign: 'center',
  }
});