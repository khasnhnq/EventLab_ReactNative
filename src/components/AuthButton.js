import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function PrimaryAuthButton({ title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.primary, pressed && styles.pressed]}
    >
      <Text style={styles.primaryTitle}>{title.toUpperCase()}</Text>
      <View style={styles.arrowCircle}><Text style={styles.arrow}>›</Text></View>
    </Pressable>
  );
}

export function SocialAuthButtons({ onGoogle, onFacebook }) {
  return (
    <View style={styles.socialList}>
      <Pressable accessibilityRole="button" onPress={onGoogle} style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}>
        <Text style={styles.googleIcon}>G</Text>
        <Text style={styles.socialText}>Login with Google</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={onFacebook} style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}>
        <View style={styles.facebookCircle}><Text style={styles.facebookF}>f</Text></View>
        <Text style={styles.socialText}>Login with Facebook</Text>
      </Pressable>
    </View>
  );
}

export function OrDivider() {
  return <Text style={styles.orText}>OR</Text>;
}

const styles = StyleSheet.create({
  primary: {
    height: 54,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    position: 'relative',
    shadowColor: '#5C59E8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 5,
  },
  primaryTitle: { color: '#FFFFFF', fontSize: 12, letterSpacing: 0.5, fontWeight: '700' },
  arrowCircle: { position: 'absolute', right: 10, width: 22, height: 22, borderRadius: 11, backgroundColor: 'rgba(59,56,211,0.44)', alignItems: 'center', justifyContent: 'center' },
  arrow: { color: '#FFFFFF', fontSize: 24, lineHeight: 25, marginTop: -3 },
  socialList: { gap: 10 },
  socialButton: { height: 46, borderRadius: 10, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
  socialText: { color: '#28273A', fontSize: 12, fontWeight: '400' },
  googleIcon: { color: '#4285F4', fontSize: 22, fontWeight: '800', fontFamily: 'sans-serif', marginTop: -1 },
  facebookCircle: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#4D7DF4', alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' },
  facebookF: { color: '#FFFFFF', fontSize: 22, lineHeight: 24, fontWeight: '700' },
  orText: { color: '#92919A', fontSize: 11, textAlign: 'center', marginTop: 22, marginBottom: 10 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
});
