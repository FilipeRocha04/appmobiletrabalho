import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme';

export default function CheckoutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Título da tela */}
      <Text style={styles.heading}>🛍️ Finalizar Pedido</Text>

      {/* Seção: Endereço de entrega */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Endereço de entrega</Text>
        <Text style={styles.sectionText}>Rua Exemplo, 123 - Centro</Text>
      </View>

      {/* Seção: Método de pagamento */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Método de pagamento</Text>
        <Text style={styles.sectionText}>Pix, Débito, Crédito ou Dinheiro</Text>
      </View>

      {/* Seção: Resumo do pedido */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Resumo do pedido</Text>
        <Text style={styles.sectionText}>Itens: 3</Text>
        <Text style={styles.sectionText}>Total: R$ 25,97</Text>
      </View>

      {/* Botão de confirmação */}
      <PrimaryButton
        label="Confirmar pedido"
        onPress={() => navigation.replace('Success')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F5F5F5',
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 1,
  },
  sectionTitle: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 6,
    color: '#2C3E50',
  },
  sectionText: {
    fontSize: 14,
    color: '#7f8c8d',
  },
});
