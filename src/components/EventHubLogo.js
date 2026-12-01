import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

/** Simple EventHub mark drawn with React Native views (no image dependency). */
export default function EventHubLogo({ size = 44, showWordmark = false, wordmarkSize = 25 }) {
  const ringWidth = Math.max(5, Math.round(size * 0.16));
  return (
    <View style={styles.wrapper}>
      <View style={[styles.mark, { width: size, height: size, borderRadius: size / 2, borderWidth: ringWidth }]}>
        <View
          style={[
            styles.opening,
            {
              right: -ringWidth - 2,
              top: size * 0.28,
              width: size * 0.42,
              height: size * 0.43,
              backgroundColor: colors.authBackground,
            },
          ]}
        />
        <View
          style={[
            styles.cyanStroke,
            {
              width: size * 0.52,
              height: ringWidth * 1.1,
              borderRadius: ringWidth,
              left: size * 0.37,
              top: size * 0.48,
              transform: [{ rotate: '-29deg' }],
            },
          ]}
        />
      </View>
      {showWordmark ? <Text style={[styles.wordmark, { fontSize: wordmarkSize }]}>EventHub</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', justifyContent: 'center' },
  mark: {
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  opening: { position: 'absolute', zIndex: 2 },
  cyanStroke: { position: 'absolute', zIndex: 3, backgroundColor: '#6BE3E6' },
  wordmark: { color: '#38384F', fontWeight: '600', letterSpacing: -0.6, marginTop: 8 },
});
