import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

// Telas principais
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';

// Cria o Tab Navigator
const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false, // esconde o cabeçalho padrão
        tabBarActiveTintColor: '#3498db', // cor ativa
        tabBarInactiveTintColor: '#aaa', // cor inativa
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Cart') iconName = 'shopping-cart';
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* Tela de Catálogo */}
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Catálogo' }} />

      {/* Tela de Carrinho */}
      <Tab.Screen name="Cart" component={CartScreen} options={{ title: 'Carrinho' }} />
    </Tab.Navigator>
  );
}
