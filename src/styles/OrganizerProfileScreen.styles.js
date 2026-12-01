import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scroll: {
    flex: 1,
  },

  content: {
    paddingBottom: 30,
  },

  // Thanh đầu trang
  topBar: {
    height: 48,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: 32,
    height: 38,
    justifyContent: "center",
  },

  backArrow: {
    color: "#181629",
    fontSize: 32,
    lineHeight: 35,
  },

  topBarSpacer: {
    flex: 1,
  },

  moreButton: {
    width: 30,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  moreIcon: {
    color: "#252337",
    fontSize: 25,
  },

  // Ảnh đại diện và tên
  identity: {
    alignItems: "center",
    paddingTop: 25,
  },

  avatar: {
    width: 91,
    height: 91,
    borderRadius: 46,
    backgroundColor: "#D5D7DC",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  avatarEmoji: {
    fontSize: 59,
  },

  organizerName: {
    marginTop: 20,
    color: "#171526",
    fontSize: 22,
    fontWeight: "600",
  },

  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 19,
  },

  statItem: {
    width: 89,
    alignItems: "center",
  },

  statNumber: {
    color: "#252339",
    fontSize: 14,
    fontWeight: "600",
  },

  statLabel: {
    color: "#8E8B9E",
    fontSize: 12,
    marginTop: 7,
  },

  statDivider: {
    width: 1,
    height: 31,
    backgroundColor: "#E4E2E9",
    marginHorizontal: 8,
  },

  // Follow và Messages
  actionRow: {
    flexDirection: "row",
    gap: 13,
    marginHorizontal: 22,
    marginTop: 22,
    marginBottom: 18,
  },

  followButton: {
    flex: 1,
    height: 49,
    backgroundColor: "#625FF5",
    borderWidth: 1,
    borderColor: "#625FF5",
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  followingButton: {
    backgroundColor: "#FFFFFF",
  },

  followIcon: {
    color: "#FFFFFF",
    fontSize: 18,
  },

  followText: {
    color: "#FFFFFF",
    fontSize: 13,
  },

  followTextActive: {
    color: "#625FF5",
  },

  messageButton: {
    flex: 1,
    height: 49,
    borderWidth: 1.2,
    borderColor: "#625FF5",
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },

  messageIcon: {
    color: "#625FF5",
    fontSize: 19,
  },

  messageText: {
    color: "#625FF5",
    fontSize: 13,
  },

  // Tab điều hướng
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#F0EFF5",
    marginHorizontal: 17,
  },

  tab: {
    flex: 1,
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
  },

  tabText: {
    color: "#858296",
    fontSize: 13,
  },

  tabTextActive: {
    color: "#625FF5",
    fontWeight: "600",
  },

  tabUnderline: {
    position: "absolute",
    bottom: 0,
    width: 54,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#625FF5",
  },

  // About
  aboutContent: {
    paddingHorizontal: 22,
    paddingTop: 19,
  },

  aboutText: {
    color: "#4C495F",
    fontSize: 14,
    lineHeight: 24,
  },

  readMore: {
    color: "#625FF5",
    fontSize: 13,
    marginTop: 1,
  },

  // Events
  eventsContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    gap: 12,
  },

  eventCard: {
    minHeight: 108,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    padding: 9,
    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#28204C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },

  cardPressed: {
    opacity: 0.8,
  },

  eventArtwork: {
    width: 75,
    height: 86,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  eventEmoji: {
    fontSize: 43,
  },

  eventInfo: {
    flex: 1,
    marginLeft: 12,
  },

  eventDate: {
    color: "#625FF5",
    fontSize: 9,
    marginBottom: 6,
  },

  eventTitle: {
    color: "#1F1D33",
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
  },

  eventLocation: {
    color: "#9693A7",
    fontSize: 10,
    marginTop: 7,
  },

  // Reviews
  reviewsContent: {
    paddingHorizontal: 22,
    paddingTop: 15,
  },

  reviewCard: {
    marginBottom: 21,
  },

  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  reviewAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#DCD8D0",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  reviewAvatarEmoji: {
    fontSize: 23,
  },

  reviewUser: {
    flex: 1,
    marginLeft: 12,
  },

  reviewName: {
    color: "#1F1D2B",
    fontSize: 13,
    fontWeight: "600",
  },

  stars: {
    color: "#F2B84B",
    fontSize: 16,
    letterSpacing: 1,
    marginTop: 2,
  },

  reviewDate: {
    color: "#B0ADBD",
    fontSize: 11,
    alignSelf: "flex-start",
    marginTop: 2,
  },

  reviewComment: {
    color: "#333143",
    fontSize: 13,
    lineHeight: 23,
    marginTop: 10,
    marginLeft: 46,
  },
});
