import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    height: 55,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    color: "#171526",
    fontSize: 20,
    fontWeight: "600",
  },

  closeButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  closeText: {
    color: "#77758A",
    fontSize: 30,
  },

  content: {
    paddingHorizontal: 24,
    paddingBottom: 25,
  },

  profileSection: {
    paddingTop: 25,
    paddingBottom: 23,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F0F5",
    marginBottom: 14,
  },

  avatar: {
    width: 66,
    height: 66,
    borderRadius: 34,
    backgroundColor: "#DCDDE4",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  avatarEmoji: {
    fontSize: 42,
  },

  userName: {
    color: "#141414",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 15,
  },

  userEmail: {
    color: "#9694A7",
    fontSize: 12,
    marginTop: 5,
  },

  menuList: {
    gap: 3,
  },

  menuItem: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
    borderRadius: 10,
  },

  menuItemPressed: {
    backgroundColor: "#F6F5FF",
  },

  menuIconBox: {
    width: 39,
    alignItems: "flex-start",
    justifyContent: "center",
  },

  menuIcon: {
    color: "#81808A",
    fontSize: 23,
    width: 28,
    textAlign: "center",
  },

  menuLabel: {
    color: "#222126",
    fontSize: 15,
    flex: 1,
  },

  menuChevron: {
    color: "#C3C1D0",
    fontSize: 23,
  },

  upgradeButton: {
    marginTop: 24,
    minHeight: 51,
    borderRadius: 10,
    backgroundColor: "#E6FCFD",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 11,
  },

  crownIcon: {
    color: "#68DDE9",
    fontSize: 24,
  },

  upgradeText: {
    color: "#64D9E5",
    fontSize: 14,
    fontWeight: "600",
  },

  versionText: {
    textAlign: "center",
    fontSize: 10,
    color: "#B6B3C5",
    marginTop: 20,
  },
});
