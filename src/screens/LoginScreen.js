import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import AnimatedInput from '../components/AnimatedInput';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme';
import { supabase } from '../services/supabase.example';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!email) e.email = 'Campo obrigatório';
    else if (!/\S+@\S+/.test(email)) e.email = 'Email inválido';
    if (!password) e.password = 'Campo obrigatório';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) return;
    // attempt supabase sign in
    (async () => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return alert(error.message || 'Erro ao autenticar');
      navigation.replace('Main');
    })();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.title}>Entrar</Text>

        <AnimatedInput
          label="Email"
          iconName="email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          error={errors.email}
        />
        <AnimatedInput
          label="Senha"
          iconName="lock"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        <PrimaryButton label="Entrar" onPress={handleLogin} style={{ marginTop: 16 }} />

        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={{ marginTop: 12 }}>
          <Text style={styles.registerText}>Não tem conta? Criar conta</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#F5F5F5',
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 16,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#00995D', // Verde Unimed
    marginBottom: 15,
    textAlign: 'start',
  },
  registerText: {
    color: '#00995D',
    fontWeight: '500',
    textAlign: 'center',
  },
});



