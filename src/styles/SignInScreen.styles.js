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
    top: -80,
    right: -95,
    width: 250,
    height: 290,
    borderRadius: 150,
    backgroundColor: "#F1F0FF",
    opacity: 0.62,
  },

  glowBottom: {
    position: "absolute",
    bottom: -100,
    left: -75,
    width: 245,
    height: 250,
    borderRadius: 140,
    backgroundColor: "#F7F0FC",
    opacity: 0.72,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 35,
    paddingBottom: 24,
    justifyContent: "center",
  },

  brand: {
    alignItems: "center",
    marginBottom: 24,
  },

  logo: {
    width: 43,
    height: 43,
    borderWidth: 7,
    borderColor: "#625FF5",
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  logoCutout: {
    position: "absolute",
    right: -8,
    top: 9,
    width: 21,
    height: 19,
    backgroundColor: colors.authBackground,
  },

  logoLine: {
    position: "absolute",
    left: 11,
    top: 17,
    width: 25,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#67D9E5",
    transform: [{ rotate: "-30deg" }],
  },

  brandName: {
    color: "#39394F",
    fontSize: 25,
    fontWeight: "600",
    marginTop: 7,
    letterSpacing: -0.5,
  },

  formSection: {
    width: "100%",
  },

  heading: {
    color: "#17172D",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 1,
    marginBottom: 14,
  },

  inputBox: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: "#E3E1E5",
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.94)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 12,
  },

  inputIcon: {
    width: 24,
    color: "#85858F",
    fontSize: 16,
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
    fontSize: 15,
    color: "#96969B",
  },

  optionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 1,
    minHeight: 28,
  },

  rememberPressable: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  toggleTrack: {
    width: 24,
    height: 14,
    borderRadius: 8,
    backgroundColor: "#C7C7D2",
    padding: 2,
    justifyContent: "center",
  },

  toggleTrackOn: {
    backgroundColor: colors.primary,
  },

  toggleThumb: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
  },

  toggleThumbOn: {
    alignSelf: "flex-end",
  },

  rememberText: {
    color: "#37364A",
    fontSize: 9,
  },

  forgotText: {
    color: "#3C3B4C",
    fontSize: 9,
  },

  primaryButtonWrap: {
    marginTop: 20,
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
