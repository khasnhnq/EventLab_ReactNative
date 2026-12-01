import { useEffect, useRef, useState } from "react";

import {
  Alert,
  Keyboard,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { styles } from "../styles/VerificationScreen.styles";

export default function VerificationScreen({ email, onBack, onComplete }) {
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(20);
  const [isFocused, setIsFocused] = useState(false);

  const inputRef = useRef(null);

  // Đồng hồ đếm ngược
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((previous) => (previous > 0 ? previous - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCodeChange = (value) => {
    const digitsOnly = value.replace(/[^0-9]/g, "").slice(0, 4);

    setCode(digitsOnly);
  };

  const handleContinue = () => {
    if (code.length !== 4) {
      Alert.alert("Mã xác thực chưa đủ", "Vui lòng nhập đủ 4 chữ số.");
      return;
    }

    Keyboard.dismiss();

    Alert.alert(
      "Verification",
      "Bạn đã nhập đủ mã OTP trong bản demo. Để xác minh mã thật và đặt lại mật khẩu, ứng dụng cần kết nối dịch vụ xác thực.",
      [
        {
          text: "Về đăng nhập",
          onPress: () => onComplete?.(),
        },
      ]
    );
  };

  const handleResend = () => {
    if (seconds > 0) {
      return;
    }

    setSeconds(20);
    setCode("");

    Alert.alert(
      "Resend code",
      "Đã đặt lại bộ đếm trong bản demo. Chưa có mã OTP thật được gửi."
    );

    inputRef.current?.focus();
  };

  const displayTime = `0:${String(seconds).padStart(2, "0")}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.glowTop} />
        <View pointerEvents="none" style={styles.glowBottom} />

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
          <Text style={styles.heading}>Verification</Text>

          <Text style={styles.description}>
            We've sent you the verification
            {"\n"}code to {email || "your email address"}
          </Text>

          {/* Nhập mã OTP */}
          <Pressable
            style={styles.otpContainer}
            onPress={() => inputRef.current?.focus()}
          >
            {[0, 1, 2, 3].map((index) => {
              const digit = code[index] || "";
              const isActive =
                isFocused &&
                (code.length === index || (code.length === 4 && index === 3));

              return (
                <View
                  key={index}
                  style={[styles.otpBox, isActive && styles.otpBoxActive]}
                >
                  <Text style={styles.otpDigit}>
                    {digit || (index === code.length ? "—" : "–")}
                  </Text>
                </View>
              );
            })}

            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={handleCodeChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              keyboardType="number-pad"
              maxLength={4}
              autoFocus
              caretHidden
              contextMenuHidden
              selectTextOnFocus={false}
              style={styles.hiddenInput}
              accessibilityLabel="Nhập mã OTP gồm 4 chữ số"
            />
          </Pressable>

          {/* Nút Continue */}
          <View style={styles.primaryButtonWrap}>
            <Pressable
              onPress={handleContinue}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>CONTINUE</Text>

              <View style={styles.arrowCircle}>
                <Text style={styles.arrowText}>›</Text>
              </View>
            </Pressable>
          </View>

          {/* Gửi lại mã */}
          <View style={styles.resendRow}>
            <Text style={styles.resendLabel}>Re-send code </Text>

            {seconds > 0 ? (
              <Text style={styles.countdown}>in {displayTime}</Text>
            ) : (
              <Pressable onPress={handleResend}>
                <Text style={styles.resendLink}>Resend</Text>
              </Pressable>
            )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
