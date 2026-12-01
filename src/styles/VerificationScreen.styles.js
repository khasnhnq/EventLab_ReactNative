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

  glowTop: {
    position: "absolute",
    top: -75,
    right: -95,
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
    paddingTop: 18,
    paddingBottom: 25,
  },

  backButton: {
    width: 34,
    height: 34,
    justifyContent: "center",
    alignItems: "flex-start",
    marginBottom: 15,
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
    marginBottom: 10,
  },

  description: {
    color: "#27263A",
    fontSize: 11,
    lineHeight: 18,
    marginBottom: 17,
  },

  otpContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    minHeight: 39,
  },

  otpBox: {
    width: 37,
    height: 39,
    borderWidth: 1,
    borderColor: "#E3E1E5",
    borderRadius: 9,
    backgroundColor: "rgba(255,255,255,0.94)",
    alignItems: "center",
    justifyContent: "center",
  },

  otpBoxActive: {
    borderColor: "#625FF5",
    borderWidth: 1.2,
  },

  otpDigit: {
    color: "#25243A",
    fontSize: 17,
    fontWeight: "500",
  },

  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
    left: 5,
    top: 5,
  },

  primaryButtonWrap: {
    marginTop: 23,
    paddingHorizontal: 10,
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

  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },

  resendLabel: {
    color: "#27263A",
    fontSize: 9,
  },

  countdown: {
    color: "#625FF5",
    fontSize: 9,
  },

  resendLink: {
    color: "#625FF5",
    fontSize: 10,
    fontWeight: "600",
  },
});
