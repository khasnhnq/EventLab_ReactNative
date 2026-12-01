import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  backButton: {
    width: 33,
    height: 38,
    justifyContent: "center",
  },

  backArrow: {
    color: "#181629",
    fontSize: 32,
    lineHeight: 35,
  },

  headerTitle: {
    color: "#19172D",
    fontSize: 21,
    fontWeight: "600",
    marginLeft: 3,
  },

  content: {
    paddingHorizontal: 19,
    paddingBottom: 32,
  },

  profileTop: {
    alignItems: "center",
    paddingTop: 29,
    paddingBottom: 27,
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

  name: {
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

  editButton: {
    marginTop: 22,
    width: 147,
    height: 47,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.2,
    borderColor: "#625FF5",
    borderRadius: 11,
    gap: 9,
  },

  editIcon: {
    color: "#625FF5",
    fontSize: 21,
  },

  editButtonText: {
    color: "#625FF5",
    fontSize: 13,
  },

  aboutSection: {
    marginTop: 0,
  },

  sectionTitle: {
    color: "#39364D",
    fontSize: 16,
    fontWeight: "600",
  },

  aboutText: {
    color: "#444156",
    fontSize: 14,
    lineHeight: 24,
    marginTop: 15,
  },

  readMore: {
    color: "#625FF5",
    fontSize: 14,
    marginTop: 0,
  },

  interestSection: {
    marginTop: 27,
  },

  interestHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  changeButton: {
    height: 28,
    borderRadius: 16,
    paddingHorizontal: 12,
    backgroundColor: "#F0EFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  changeIcon: {
    color: "#625FF5",
    fontSize: 13,
  },

  changeText: {
    color: "#625FF5",
    fontSize: 9,
    fontWeight: "600",
  },

  interestList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },

  interestChip: {
    minHeight: 30,
    borderRadius: 18,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  interestText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "500",
  },

  organizerDemoButton: {
    marginTop: 30,
    alignSelf: "flex-start",
    paddingVertical: 9,
  },

  organizerDemoText: {
    color: "#625FF5",
    fontSize: 12,
    fontWeight: "600",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(20,18,38,0.4)",
    justifyContent: "center",
    padding: 22,
  },

  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 21,
  },

  modalTitle: {
    color: "#252339",
    fontSize: 19,
    fontWeight: "600",
    marginBottom: 18,
  },

  fieldLabel: {
    fontSize: 12,
    color: "#666477",
    marginBottom: 7,
  },

  modalInput: {
    minHeight: 43,
    borderWidth: 1,
    borderColor: "#E4E2EB",
    borderRadius: 9,
    paddingHorizontal: 12,
    color: "#28263A",
    fontSize: 13,
    marginBottom: 14,
  },

  aboutInput: {
    height: 95,
    paddingTop: 10,
  },

  modalInterestList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginBottom: 15,
  },

  modalInterest: {
    borderWidth: 1,
    borderColor: "#E4E2EB",
    borderRadius: 18,
    paddingVertical: 9,
    paddingHorizontal: 11,
  },

  modalInterestSelected: {
    backgroundColor: "#625FF5",
    borderColor: "#625FF5",
  },

  modalInterestText: {
    color: "#5F5C72",
    fontSize: 12,
  },

  modalInterestTextSelected: {
    color: "#FFFFFF",
  },

  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 8,
  },

  cancelButton: {
    paddingHorizontal: 17,
    height: 41,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#E4E2EB",
    alignItems: "center",
    justifyContent: "center",
  },

  cancelText: {
    color: "#555267",
    fontSize: 11,
    fontWeight: "600",
  },

  saveButton: {
    paddingHorizontal: 24,
    height: 41,
    borderRadius: 9,
    backgroundColor: "#625FF5",
    alignItems: "center",
    justifyContent: "center",
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
});
