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
import { styles } from "../styles/SignUpScreen.styles";

function InputField({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  onTogglePassword,
  keyboardType = "default",
  autoCapitalize = "none",
}) {
  return (
    <View style={styles.inputBox}>
      <Text style={styles.inputIcon}>{icon}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#88899B"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        selectionColor={colors.primary}
      />

      {onTogglePassword && (
        <Pressable onPress={onTogglePassword} style={styles.eyeButton}>
          <Text style={styles.eyeIcon}>{secureTextEntry ? "◉" : "⊘"}</Text>
        </Pressable>
      )}
    </View>
  );
}

function PrimaryButton({ title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.primaryButtonText}>{title}</Text>

      <View style={styles.arrowCircle}>
        <Text style={styles.arrowText}>›</Text>
      </View>
    </Pressable>
  );
}

function SocialButton({ provider, onPress }) {
  const isGoogle = provider === "Google";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.socialButton,
        pressed && styles.buttonPressed,
      ]}
    >
      {isGoogle ? (
        <Text style={styles.googleIcon}>G</Text>
      ) : (
        <View style={styles.facebookCircle}>
          <Text style={styles.facebookLetter}>f</Text>
        </View>
      )}

      <Text style={styles.socialButtonText}>Login with {provider}</Text>
    </Pressable>
  );
}

export default function SignUpScreen({ onSignIn, onSignUpSuccess }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignUp = () => {
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Thiếu thông tin", "Vui lòng nhập đầy đủ các trường.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert(
        "Email không hợp lệ",
        "Vui lòng nhập địa chỉ email chính xác."
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert("Mật khẩu quá ngắn", "Mật khẩu cần có ít nhất 6 ký tự.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Mật khẩu không khớp",
        "Vui lòng kiểm tra lại mật khẩu xác nhận."
      );
      return;
    }

    Alert.alert(
      "Đăng ký demo",
      "Thông tin hợp lệ. Bạn muốn tiếp tục vào trang chủ không?",
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Tiếp tục",
          onPress: () => onSignUpSuccess?.(),
        },
      ]
    );
  };

  const handleSocialLogin = (provider) => {
    Alert.alert(
      `Đăng ký bằng ${provider}`,
      `Bạn cần tích hợp dịch vụ xác thực ${provider} để sử dụng chức năng này.`
    );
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
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Pressable onPress={onSignIn} style={styles.backButton}>
              <Text style={styles.backArrow}>‹</Text>
            </Pressable>

            <Text style={styles.heading}>Sign up</Text>

            <View style={styles.formSection}>
              <InputField
                icon="♙"
                placeholder="Full name"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />

              <InputField
                icon="✉"
                placeholder="abc@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />

              <InputField
                icon="♙"
                placeholder="Your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                onTogglePassword={() =>
                  setShowPassword((previous) => !previous)
                }
              />

              <InputField
                icon="♙"
                placeholder="Confirm password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                onTogglePassword={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
              />

              <View style={styles.primaryButtonWrap}>
                <PrimaryButton title="SIGN UP" onPress={handleSignUp} />
              </View>
            </View>

            <Text style={styles.orText}>OR</Text>

            <View style={styles.socialList}>
              <SocialButton
                provider="Google"
                onPress={() => handleSocialLogin("Google")}
              />

              <SocialButton
                provider="Facebook"
                onPress={() => handleSocialLogin("Facebook")}
              />
            </View>

            <View style={styles.bottomPrompt}>
              <Text style={styles.promptText}>Already have an account? </Text>

              <Pressable onPress={onSignIn}>
                <Text style={styles.linkText}>Signin</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
