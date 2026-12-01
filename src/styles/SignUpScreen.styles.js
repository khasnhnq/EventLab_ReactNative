import { StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.authBackground,
  },

  screen: {
    flex: 1,
    backgroundColor: colors.authBackground,
    overflow: "hidden",
  },

  keyboardView: {
    flex: 1,
  },

  glowTop: {
    position: "absolute",
    top: -75,
    right: -100,
    width: 250,
    height: 280,
    borderRadius: 150,
    backgroundColor: "#F1F0FF",
    opacity: 0.62,
  },

  glowBottom: {
    position: "absolute",
    bottom: -100,
    left: -80,
    width: 245,
    height: 250,
    borderRadius: 140,
    backgroundColor: "#F7F0FC",
    opacity: 0.72,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
    justifyContent: "center",
  },

  backButton: {
    width: 34,
    height: 34,
    justifyContent: "center",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  backArrow: {
    color: "#17172D",
    fontSize: 31,
    lineHeight: 34,
    fontWeight: "300",
  },

  heading: {
    color: "#17172D",
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 14,
  },

  formSection: {
    width: "100%",
  },

  inputBox: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: "#E3E1E5",
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.94)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 11,
    marginBottom: 12,
  },

  inputIcon: {
    width: 24,
    color: "#85858F",
    fontSize: 15,
  },

  input: {
    flex: 1,
    color: colors.text,
    fontSize: 11,
    minHeight: 42,
    paddingVertical: 0,
    paddingRight: 5,
  },

  eyeButton: {
    width: 27,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  eyeIcon: {
    color: "#96969B",
    fontSize: 15,
  },

  primaryButtonWrap: {
    marginTop: 16,
    paddingHorizontal: 17,
  },

  primaryButton: {
    height: 42,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    position: "relative",
    shadowColor: "#5C59E8",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 5,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 10,
    letterSpacing: 0.5,
    fontWeight: "700",
  },

  arrowCircle: {
    position: "absolute",
    right: 10,
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: "rgba(59,56,211,0.44)",
    alignItems: "center",
    justifyContent: "center",
  },

  arrowText: {
    color: "#FFFFFF",
    fontSize: 23,
    lineHeight: 24,
    marginTop: -3,
  },

  buttonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },

  orText: {
    color: "#92919A",
    fontSize: 11,
    textAlign: "center",
    marginTop: 22,
    marginBottom: 10,
  },

  socialList: {
    gap: 10,
  },

  socialButton: {
    minHeight: 42,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
  },

  socialButtonText: {
    color: "#28273A",
    fontSize: 11,
    fontWeight: "400",
  },

  googleIcon: {
    color: "#4285F4",
    fontSize: 22,
    fontWeight: "800",
  },

  facebookCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#4D7DF4",
    alignItems: "center",
    justifyContent: "flex-end",
    overflow: "hidden",
  },

  facebookLetter: {
    color: "#FFFFFF",
    fontSize: 22,
    lineHeight: 24,
    fontWeight: "700",
  },

  bottomPrompt: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 19,
    paddingBottom: 2,
  },

  promptText: {
    color: "#26253A",
    fontSize: 10,
  },

  linkText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: "500",
  },
});
