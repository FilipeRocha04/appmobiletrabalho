import React, { useRef, useState } from 'react';
import { View, TextInput, Animated, Text, StyleSheet, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme';

/**
 * Input animado com label flutuante, ícone e validação.
 * - Suporte completo para Expo Web e Mobile.
 * - Label animada com transição suave.
 * - Melhor contraste, padding e espaçamento.
 */
export default function AnimatedInput({
  label,
  iconName,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType = 'default',
  error,
  autoCapitalize = 'none',
  autoCorrect = false
}) {
  const animatedFocus = useRef(new Animated.Value(value ? 1 : 0)).current;
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(animatedFocus, {
      toValue: 1,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!value)
      Animated.timing(animatedFocus, {
        toValue: 0,
        duration: 180,
        useNativeDriver: false,
      }).start();
  };

  const labelStyle = {
    top: animatedFocus.interpolate({
      inputRange: [0, 1],
      outputRange: [18, -6],
    }),
    fontSize: animatedFocus.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 13],
    }),
    color: error
      ? colors.error
      : isFocused
      ? colors.accent
      : '#777',
  };

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.container,
          { borderColor: error ? colors.error : isFocused ? colors.accent : '#ccc' },
        ]}
      >
        {iconName && (
          <MaterialIcons
            name={iconName}
            size={20}
            color={isFocused ? colors.accent : '#999'}
            style={styles.icon}
          />
        )}

        <View style={{ flex: 1 }}>
          <Animated.Text style={[styles.label, labelStyle]}>{label}</Animated.Text>

          <TextInput
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoCorrect={autoCorrect}
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor="#bbb"
          />
        </View>
      </View>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: Platform.OS === 'web' ? 10 : 6,
    transition: 'border-color 0.2s ease',
  },
  icon: {
    marginRight: 8,
  },
  label: {
    position: 'absolute',
    left: 0,
    backgroundColor: '#fff',
    paddingHorizontal: 2,
  },
  input: {
    height: 44,
    paddingTop: 18,
    fontSize: 16,
    color: colors.text || '#333',
    outlineStyle: 'none',
  },
  error: {
    color: colors.error,
    marginTop: 4,
    fontSize: 12,
  },
});

