import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10,8,25,0.48)",
  },

  sheet: {
    height: "84%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 8,
    overflow: "hidden",
  },

  handle: {
    width: 38,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#D8D7DD",
    alignSelf: "center",
    marginBottom: 14,
  },

  title: {
    color: "#1C1A30",
    fontSize: 21,
    fontWeight: "600",
    paddingHorizontal: 22,
    marginBottom: 13,
  },

  searchBox: {
    height: 46,
    marginHorizontal: 21,
    borderWidth: 1,
    borderColor: "#EEEAF2",
    borderRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 14,
  },

  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 13,
    color: "#29273D",
  },

  searchIcon: {
    color: "#625FF5",
    fontSize: 24,
    marginLeft: 8,
  },

  friendScroll: {
    flex: 1,
  },

  friendList: {
    paddingHorizontal: 22,
    paddingBottom: 10,
  },

  friendRow: {
    minHeight: 55,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },

  avatar: {
    width: 39,
    height: 39,
    borderRadius: 21,
    backgroundColor: "#E5E5EF",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  avatarEmoji: {
    fontSize: 27,
  },

  friendInfo: {
    flex: 1,
    marginLeft: 12,
  },

  friendName: {
    color: "#1F1D32",
    fontSize: 13,
    fontWeight: "600",
  },

  followers: {
    color: "#918EA3",
    fontSize: 11,
    marginTop: 4,
  },

  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#E1E1E5",
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxSelected: {
    backgroundColor: "#625FF5",
  },

  checkmark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  emptySearch: {
    paddingTop: 30,
    alignItems: "center",
  },

  emptySearchText: {
    color: "#8E8BA0",
    fontSize: 13,
  },

  footer: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 18,
    backgroundColor: "#FFFFFF",
  },

  inviteButton: {
    height: 52,
    borderRadius: 15,
    backgroundColor: "#625FF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    elevation: 4,
    shadowColor: "#625FF5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.19,
    shadowRadius: 10,
  },

  inviteButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.5,
  },

  arrowCircle: {
    position: "absolute",
    right: 11,
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: "#5147E5",
    alignItems: "center",
    justifyContent: "center",
  },

  arrowText: {
    color: "#FFFFFF",
    fontSize: 25,
    lineHeight: 27,
    marginTop: -3,
  },

  selectedCount: {
    color: "#9693A7",
    fontSize: 10,
    textAlign: "center",
    marginTop: 7,
  },

  buttonPressed: {
    opacity: 0.8,
  },
});
