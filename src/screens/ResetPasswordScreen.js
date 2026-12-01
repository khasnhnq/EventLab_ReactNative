import { useState } from "react";

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { colors } from "../theme/colors";
import { styles } from "../styles/ResetPasswordScreen.styles";

export default function ResetPasswordScreen({ onBack, onSendCode }) {
  const [email, setEmail] = useState("");

  const handleSend = () => {
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      Alert.alert("Thiếu email", "Vui lòng nhập địa chỉ email của bạn.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      Alert.alert("Email không hợp lệ", "Vui lòng kiểm tra lại địa chỉ email.");
      return;
    }

    // Chuyển sang màn hình Verification và truyền email.
    // Đây là luồng demo, chưa gửi email thật.
    onSendCode?.(cleanEmail);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.glowTop} />
        <View pointerEvents="none" style={styles.glowBottom} />

        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Nút quay lại */}
            <Pressable
              onPress={onBack}
              style={styles.backButton}
              accessibilityRole="button"
              accessibilityLabel="Quay lại"
            >
              <Text style={styles.backArrow}>‹</Text>
            </Pressable>

            {/* Tiêu đề */}
            <Text style={styles.heading}>Reset Password</Text>

            <Text style={styles.description}>
              Please enter your email address to
              {"\n"}request a password reset
            </Text>

            {/* Ô nhập email */}
            <View style={styles.inputBox}>
              <Text style={styles.inputIcon}>✉</Text>

              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="abc@email.com"
                placeholderTextColor="#88899B"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="send"
                onSubmitEditing={handleSend}
                selectionColor={colors.primary}
              />
            </View>

            {/* Nút gửi */}
            <View style={styles.primaryButtonWrap}>
              <Pressable
                onPress={handleSend}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.primaryButtonText}>SEND</Text>

                <View style={styles.arrowCircle}>
                  <Text style={styles.arrowText}>›</Text>
                </View>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
