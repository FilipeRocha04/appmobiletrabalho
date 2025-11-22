import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet, Dimensions, Platform } from 'react-native';
import { colors } from '../theme';

const { width } = Dimensions.get('window');

export default function TopToast({ visible, message = '', duration = 3000 }){
  const anim = useRef(new Animated.Value(0)).current; // 0 hidden, 1 visible

  useEffect(() => {
    if(visible){
      Animated.timing(anim, { toValue: 1, duration: 260, useNativeDriver: true }).start();
      const t = setTimeout(() => {
        Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: true }).start();
      }, duration);
      return () => clearTimeout(t);
    } else {
      Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: true }).start();
    }
  }, [visible, anim, duration]);

  const translateY = anim.interpolate({ inputRange:[0,1], outputRange:[-24,0] });
  const opacity = anim;

  if(!message) return null;

  return (
    <Animated.View pointerEvents="none" style={[styles.container, { transform:[{ translateY }], opacity }] }>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 12,
    right: 12,
    maxWidth: width * 0.8,
    backgroundColor: '#222',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 }
  },
  text: { color: '#fff', fontWeight: '600' }
});
