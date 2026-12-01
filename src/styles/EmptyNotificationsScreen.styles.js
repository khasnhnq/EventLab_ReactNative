import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    height: 57,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  backButton: {
    width: 31,
    height: 40,
    justifyContent: "center",
  },

  backArrow: {
    color: "#19172B",
    fontSize: 32,
    lineHeight: 35,
  },

  headerTitle: {
    color: "#1D1B30",
    fontSize: 20,
    fontWeight: "600",
    marginLeft: 3,
  },

  headerSpacer: {
    flex: 1,
  },

  moreIcon: {
    color: "#252337",
    fontSize: 25,
  },

  content: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingBottom: 65,
  },

  illustration: {
    width: 210,
    height: 210,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 26,
  },

  ghost: {
    width: 104,
    height: 128,
    borderTopLeftRadius: 53,
    borderTopRightRadius: 53,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: "#FEFEFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#D7D5F1",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
  },

  ghostFace: {
    color: "#DCDDFC",
    fontSize: 22,
    letterSpacing: 6,
    marginLeft: 6,
  },

  ghostSmile: {
    color: "#625FF5",
    fontSize: 35,
    fontWeight: "600",
    marginTop: -8,
  },

  signalOne: {
    position: "absolute",
    top: 35,
    left: 28,
    width: 23,
    height: 38,
    borderTopWidth: 3,
    borderLeftWidth: 2,
    borderColor: "#F0EFFF",
    borderTopLeftRadius: 25,
    transform: [{ rotate: "15deg" }],
  },

  signalTwo: {
    position: "absolute",
    top: 51,
    left: 17,
    width: 29,
    height: 29,
    borderTopWidth: 3,
    borderLeftWidth: 2,
    borderColor: "#F0EFFF",
    borderTopLeftRadius: 22,
    transform: [{ rotate: "12deg" }],
  },

  notificationBadge: {
    position: "absolute",
    right: 23,
    bottom: 45,
    width: 34,
    height: 34,
    borderRadius: 18,
    backgroundColor: "#625FF5",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  ghostShadow: {
    position: "absolute",
    bottom: 24,
    width: 38,
    height: 13,
    borderRadius: 20,
    backgroundColor: "#FAFAFF",
  },

  emptyTitle: {
    color: "#40405A",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },

  emptyDescription: {
    color: "#9291A9",
    fontSize: 13,
    lineHeight: 25,
    textAlign: "center",
    marginTop: 14,
  },
});
