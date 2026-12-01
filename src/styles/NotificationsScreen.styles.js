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
    borderBottomWidth: 1,
    borderBottomColor: "#F5F4F8",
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
    flex: 1,
    color: "#1D1B30",
    fontSize: 20,
    fontWeight: "600",
    marginLeft: 3,
  },

  moreButton: {
    width: 31,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  moreIcon: {
    color: "#252337",
    fontSize: 26,
  },

  list: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 30,
  },

  notificationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 18,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 21,
    backgroundColor: "#E9DDFE",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginRight: 12,
  },

  avatarEmoji: {
    fontSize: 27,
  },

  notificationBody: {
    flex: 1,
    paddingTop: 1,
    paddingRight: 5,
  },

  notificationMessage: {
    color: "#4B4860",
    fontSize: 12,
    lineHeight: 19,
  },

  personName: {
    color: "#18172A",
    fontWeight: "700",
  },

  notificationTime: {
    color: "#767388",
    fontSize: 9,
    marginTop: 4,
    minWidth: 54,
    textAlign: "right",
  },

  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 9,
  },

  rejectButton: {
    flex: 1,
    height: 35,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#E7E5ED",
    alignItems: "center",
    justifyContent: "center",
  },

  rejectText: {
    color: "#858290",
    fontSize: 11,
  },

  acceptButton: {
    flex: 1,
    height: 35,
    borderRadius: 7,
    backgroundColor: "#625FF5",
    alignItems: "center",
    justifyContent: "center",
  },

  acceptText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "500",
  },

  inlineEmpty: {
    alignItems: "center",
    paddingTop: 90,
  },

  inlineEmptyTitle: {
    color: "#38364D",
    fontSize: 17,
    fontWeight: "600",
  },

  inlineEmptyLink: {
    color: "#625FF5",
    fontSize: 12,
    marginTop: 12,
  },
});
