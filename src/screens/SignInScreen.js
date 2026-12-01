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
import { styles } from "../styles/SignInScreen.styles";

function EventHubLogo() {
  return (
    <View style={styles.brand}>
      <View style={styles.logo}>
        <View style={styles.logoCutout} />
        <View style={styles.logoLine} />
      </View>

      <Text style={styles.brandName}>EventHub</Text>
    </View>
  );
}

function InputField({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  onTogglePassword,
  keyboardType = "default",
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
        autoCapitalize="none"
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

export default function SignInScreen({
  onSignUp,
  onForgotPassword,
  onSignInSuccess,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    if (!email.trim() || !password) {
      Alert.alert("Thiếu thông tin", "Vui lòng nhập email và mật khẩu.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert("Email không hợp lệ", "Vui lòng kiểm tra địa chỉ email.");
      return;
    }

    Alert.alert(
      "EventHub",
      "Đây là đăng nhập demo. Bạn có muốn tiếp tục vào trang chủ không?",
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Tiếp tục",
          onPress: () => onSignInSuccess?.(),
        },
      ]
    );
  };

  const handleForgotPassword = () => {
    if (onForgotPassword) {
      onForgotPassword();
    } else {
      Alert.alert("Forgot Password?", "Chức năng này chưa được kết nối.");
    }
  };

  const handleSocialLogin = (provider) => {
    Alert.alert(
      `Đăng nhập ${provider}`,
      `Bạn cần tích hợp xác thực ${provider} để dùng chức năng này.`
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
            <EventHubLogo />

            <View style={styles.formSection}>
              <Text style={styles.heading}>Sign in</Text>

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

              <View style={styles.optionsRow}>
                <Pressable
                  style={styles.rememberPressable}
                  onPress={() => setRememberMe((previous) => !previous)}
                >
                  <View
                    style={[
                      styles.toggleTrack,
                      rememberMe && styles.toggleTrackOn,
                    ]}
                  >
                    <View
                      style={[
                        styles.toggleThumb,
                        rememberMe && styles.toggleThumbOn,
                      ]}
                    />
                  </View>

                  <Text style={styles.rememberText}>Remember Me</Text>
                </Pressable>

                <Pressable onPress={handleForgotPassword} hitSlop={8}>
                  <Text style={styles.forgotText}>Forgot Password?</Text>
                </Pressable>
              </View>

              <View style={styles.primaryButtonWrap}>
                <PrimaryButton title="SIGN IN" onPress={handleSignIn} />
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
              <Text style={styles.promptText}>Don’t have an account? </Text>

              <Pressable onPress={onSignUp}>
                <Text style={styles.linkText}>Sign up</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
