import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scrollContent: {
    paddingBottom: 25,
  },

  hero: {
    height: 255,
    backgroundColor: "#553743",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  heroGlow: {
    position: "absolute",
    width: 290,
    height: 290,
    borderRadius: 150,
    backgroundColor: "#B86665",
    opacity: 0.55,
    top: 25,
  },

  heroArtwork: {
    fontSize: 66,
    marginTop: 28,
  },

  heroCrowd: {
    fontSize: 31,
    marginTop: 25,
  },

  heroToolbar: {
    position: "absolute",
    top: 12,
    left: 17,
    right: 17,
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: 35,
    height: 40,
    justifyContent: "center",
  },

  backIcon: {
    color: "#FFFFFF",
    fontSize: 36,
    lineHeight: 38,
  },

  heroTitle: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "600",
    marginLeft: 4,
  },

  saveButton: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.28)",
    alignItems: "center",
    justifyContent: "center",
  },

  saveIcon: {
    color: "#FFFFFF",
    fontSize: 20,
  },

  attendeeBar: {
    minHeight: 65,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    marginHorizontal: 27,
    marginTop: -25,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#32284B",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
  },

  avatarStack: {
    flexDirection: "row",
    alignItems: "center",
  },

  attendeeAvatar: {
    fontSize: 24,
    marginRight: -7,
  },

  goingText: {
    color: "#625AF5",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 13,
    flex: 1,
  },

  inviteButton: {
    minWidth: 66,
    height: 32,
    borderRadius: 9,
    backgroundColor: "#625AF5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  inviteText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },

  content: {
    paddingHorizontal: 23,
    paddingTop: 25,
  },

  eventTitle: {
    color: "#171526",
    fontSize: 31,
    lineHeight: 40,
    fontWeight: "400",
    marginBottom: 22,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
  },

  infoIconBox: {
    width: 53,
    height: 53,
    borderRadius: 15,
    backgroundColor: "#F0EFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  infoIcon: {
    color: "#625AF5",
    fontSize: 24,
    fontWeight: "600",
  },

  infoTextBlock: {
    flex: 1,
  },

  infoTitle: {
    color: "#39364D",
    fontSize: 15,
    fontWeight: "600",
  },

  infoDescription: {
    color: "#89879E",
    fontSize: 12,
    marginTop: 6,
    lineHeight: 18,
  },

  organizerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 27,
  },

  organizerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#F0DBD0",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  organizerEmoji: {
    fontSize: 29,
  },

  organizerInfo: {
    flex: 1,
    marginLeft: 12,
  },

  organizerName: {
    color: "#28253A",
    fontSize: 14,
  },

  organizerRole: {
    color: "#8B89A1",
    fontSize: 12,
    marginTop: 4,
  },

  followButton: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9,
    backgroundColor: "#EFEEFF",
  },

  followingButton: {
    backgroundColor: "#DDF5E6",
  },

  followText: {
    color: "#625AF5",
    fontSize: 12,
  },

  aboutTitle: {
    color: "#39364D",
    fontSize: 19,
    fontWeight: "600",
    marginBottom: 12,
  },

  aboutDescription: {
    color: "#7D7A90",
    fontSize: 15,
    lineHeight: 26,
  },

  bottomBar: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F4F3F8",
  },

  buyButton: {
    height: 60,
    borderRadius: 16,
    backgroundColor: "#625AF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    shadowColor: "#625AF5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },

  buyButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  buyArrowCircle: {
    position: "absolute",
    right: 12,
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: "#5147E5",
    alignItems: "center",
    justifyContent: "center",
  },

  buyArrow: {
    color: "#FFFFFF",
    fontSize: 28,
    lineHeight: 31,
    marginTop: -3,
  },

  buttonPressed: {
    opacity: 0.8,
  },
});
