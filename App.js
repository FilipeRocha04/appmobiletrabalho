import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Suas rotas
import AuthStack from './src/navigation/AuthStack';
import MainTabs from './src/navigation/MainTabs';
import AddProductScreen from './src/screens/AddProductScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false, // remove cabeçalhos do Stack
            animation: 'none', // evita erro no Web
          }}
        >
          {/* Tela de autenticação */}
          <Stack.Screen name="Auth" component={AuthStack} />

          {/* Telas principais (com abas) */}
          <Stack.Screen name="Main" component={MainTabs} />

          {/* Tela para cadastrar novo produto (acessível via navegação) */}
          <Stack.Screen name="AddProduct" component={AddProductScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
