import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10,8,25,0.52)",
  },

  sheet: {
    minHeight: "43%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 9,
    paddingBottom: 22,
  },

  handle: {
    width: 38,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#D8D7DD",
    alignSelf: "center",
    marginBottom: 18,
  },

  title: {
    color: "#1D1B30",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 19,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 22,
  },

  shareItem: {
    width: "25%",
    alignItems: "center",
  },

  shareIconBox: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  shareIcon: {
    fontSize: 24,
    fontWeight: "700",
  },

  shareLabel: {
    color: "#555267",
    fontSize: 10,
    marginTop: 8,
    textAlign: "center",
  },

  cancelButton: {
    height: 47,
    borderRadius: 12,
    backgroundColor: "#EFEFF1",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },

  cancelButtonPressed: {
    opacity: 0.7,
  },

  cancelText: {
    color: "#4E4C57",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
