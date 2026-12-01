import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';

function FieldIcon({ type }) {
  if (type === 'mail') {
    return (
      <View style={iconStyles.mail}>
        <View style={iconStyles.mailLeft} />
        <View style={iconStyles.mailRight} />
      </View>
    );
  }
  if (type === 'user') {
    return (
      <View style={iconStyles.user}>
        <View style={iconStyles.userHead} />
        <View style={iconStyles.userBody} />
      </View>
    );
  }
  return (
    <View style={iconStyles.lockWrap}>
      <View style={iconStyles.lockArc} />
      <View style={iconStyles.lockBody}>
        <View style={iconStyles.lockDot} />
      </View>
    </View>
  );
}

export default function AuthField({
  icon = 'mail',
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  autoCapitalize = 'none',
  secureTextEntry = false,
  onToggleSecure,
  returnKeyType = 'next',
  onSubmitEditing,
  inputRef,
  textContentType,
  autoComplete,
}) {
  return (
    <View style={styles.field}>
      <View style={styles.iconSlot}>
        <FieldIcon type={icon} />
      </View>
      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#88899B"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        secureTextEntry={secureTextEntry}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
        textContentType={textContentType}
        autoComplete={autoComplete}
        underlineColorAndroid="transparent"
        selectionColor={colors.primary}
      />
      {onToggleSecure ? (
        <Pressable
          onPress={onToggleSecure}
          accessibilityRole="button"
          accessibilityLabel={secureTextEntry ? 'Show password' : 'Hide password'}
          hitSlop={12}
          style={styles.eyeButton}
        >
          <Text style={styles.eyeGlyph}>{secureTextEntry ? '◉' : '◉'}</Text>
          <View style={styles.eyeSlash} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 51,
    borderWidth: 1,
    borderColor: '#E3E1E5',
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  iconSlot: { width: 24, alignItems: 'flex-start', justifyContent: 'center' },
  input: { flex: 1, color: colors.text, fontSize: 12, minHeight: 49, paddingVertical: 0, paddingRight: 5 },
  eyeButton: { width: 25, height: 36, alignItems: 'center', justifyContent: 'center' },
  eyeGlyph: { fontSize: 13, color: '#96969B' },
  eyeSlash: { position: 'absolute', width: 17, height: 1.8, backgroundColor: '#96969B', transform: [{ rotate: '-38deg' }] },
});

const iconStyles = StyleSheet.create({
  mail: { width: 14, height: 11, borderWidth: 1.15, borderColor: '#8D8A91', borderRadius: 3, overflow: 'hidden' },
  mailLeft: { position: 'absolute', width: 8, height: 8, borderLeftWidth: 1, borderBottomWidth: 1, borderColor: '#8D8A91', left: 1.8, top: -4, transform: [{ rotate: '-45deg' }] },
  mailRight: { position: 'absolute', width: 8, height: 8, borderRightWidth: 1, borderBottomWidth: 1, borderColor: '#8D8A91', right: 1.8, top: -4, transform: [{ rotate: '45deg' }] },
  user: { width: 15, height: 17, alignItems: 'center', justifyContent: 'flex-end' },
  userHead: { width: 6, height: 6, borderRadius: 3, borderWidth: 1, borderColor: '#8D8A91', marginBottom: 2 },
  userBody: { width: 12, height: 6, borderTopLeftRadius: 6, borderTopRightRadius: 6, borderWidth: 1, borderColor: '#8D8A91', borderBottomWidth: 0 },
  lockWrap: { width: 15, height: 17, alignItems: 'center', justifyContent: 'flex-end' },
  lockArc: { position: 'absolute', width: 8, height: 8, top: 0, borderWidth: 1, borderColor: '#8D8A91', borderTopLeftRadius: 5, borderTopRightRadius: 5, borderBottomWidth: 0 },
  lockBody: { width: 11, height: 10, borderWidth: 1, borderColor: '#8D8A91', borderRadius: 2, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF' },
  lockDot: { width: 2.2, height: 3.5, borderRadius: 1, backgroundColor: '#8D8A91' },
});
