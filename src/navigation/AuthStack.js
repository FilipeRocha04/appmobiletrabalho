import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Telas de autenticação
import RegisterScreen from '../screens/RegisterScreen';
import LoginScreen from '../screens/LoginScreen';

// Cria o Stack Navigator
const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator
      initialRouteName="Login" // define qual tela aparece primeiro
      screenOptions={{
        headerShown: false, // oculta o header em todas as telas
        animation: 'slide_from_right', // animação suave entre telas
      }}
    >
      {/* Tela de cadastro */}
      <Stack.Screen name="Register" component={RegisterScreen} />

      {/* Tela de login */}
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
