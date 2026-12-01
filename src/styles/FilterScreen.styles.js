import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#1B1929",
  },

  sheet: {
    flex: 1,
    marginTop: 42,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    paddingTop: 7,
    overflow: "hidden",
  },

  handle: {
    width: 37,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#D8D7DC",
    alignSelf: "center",
    marginTop: 2,
    marginBottom: 8,
  },

  titleRow: {
    height: 45,
    paddingHorizontal: 21,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    color: "#1D1B2C",
    fontSize: 17,
    fontWeight: "600",
  },

  closeButton: {
    width: 33,
    height: 33,
    alignItems: "center",
    justifyContent: "center",
  },

  closeText: {
    color: "#92909F",
    fontSize: 24,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 3,
    paddingBottom: 10,
  },

  categoryList: {
    gap: 12,
    paddingTop: 7,
    paddingBottom: 15,
  },

  categoryItem: {
    minWidth: 43,
    alignItems: "center",
  },

  categoryCircle: {
    width: 40,
    height: 40,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  categoryCircleInactive: {
    borderWidth: 1,
    borderColor: "#F0EEF4",
  },

  categoryIcon: {
    fontSize: 20,
    fontWeight: "600",
  },

  categoryLabel: {
    color: "#747183",
    fontSize: 9,
    marginTop: 6,
  },

  categoryLabelActive: {
    color: "#5148E7",
    fontWeight: "600",
  },

  sectionLabel: {
    color: "#252337",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 13,
    marginBottom: 12,
  },

  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 7,
  },

  dateButton: {
    flex: 1,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#EAE8EE",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },

  dateButtonActive: {
    backgroundColor: "#625FF5",
    borderColor: "#625FF5",
  },

  dateButtonText: {
    fontSize: 10,
    color: "#8F8D9B",
  },

  dateButtonTextActive: {
    color: "#FFFFFF",
  },

  calendarButton: {
    marginTop: 9,
    height: 33,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ECEAF1",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },

  calendarIcon: {
    fontSize: 16,
    color: "#625FF5",
    marginRight: 7,
  },

  calendarText: {
    flex: 1,
    fontSize: 10,
    color: "#8F8D9B",
  },

  calendarArrow: {
    color: "#625FF5",
    fontSize: 21,
  },

  locationBox: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: "#EAE8EE",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
  },

  locationIcon: {
    color: "#625FF5",
    fontSize: 18,
    marginRight: 9,
  },

  locationInput: {
    flex: 1,
    height: 40,
    fontSize: 11,
    color: "#343249",
  },

  locationArrow: {
    color: "#625FF5",
    fontSize: 22,
    paddingHorizontal: 5,
  },

  priceHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 5,
  },

  priceValue: {
    fontSize: 11,
    color: "#625FF5",
    fontWeight: "500",
  },

  pricePanel: {
    paddingTop: 2,
  },

  priceLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },

  priceSmall: {
    fontSize: 9,
    color: "#AAA8B6",
  },

  priceAdjustRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 18,
  },

  priceControl: {
    flex: 1,
    height: 35,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#EEECF3",
    borderRadius: 9,
    paddingHorizontal: 5,
  },

  priceAdjustButton: {
    width: 27,
    height: 27,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F1FF",
    borderRadius: 7,
  },

  priceAdjustText: {
    color: "#625FF5",
    fontSize: 18,
    lineHeight: 22,
  },

  priceNumber: {
    color: "#5148E7",
    fontSize: 11,
    fontWeight: "600",
  },

  priceTrack: {
    height: 27,
    marginTop: 9,
    justifyContent: "center",
  },

  priceTrackActive: {
    height: 2,
    borderRadius: 1,
    backgroundColor: "#DAD7FF",
  },

  priceHandleLeft: {
    position: "absolute",
    left: "22%",
    width: 21,
    height: 25,
    borderWidth: 1,
    borderColor: "#625FF5",
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  priceHandleRight: {
    position: "absolute",
    right: "22%",
    width: 21,
    height: 25,
    borderWidth: 1,
    borderColor: "#625FF5",
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  priceHandleArrow: {
    color: "#625FF5",
    fontSize: 16,
    lineHeight: 19,
  },

  bottomSpace: {
    height: 15,
  },

  footer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1EFF5",
    backgroundColor: "#FFFFFF",
  },

  resetButton: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E7E5ED",
    alignItems: "center",
    justifyContent: "center",
  },

  resetButtonText: {
    color: "#3B394D",
    fontSize: 10,
    fontWeight: "600",
  },

  applyButton: {
    flex: 1.3,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#625FF5",
    alignItems: "center",
    justifyContent: "center",
  },

  applyButtonText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  buttonPressed: {
    opacity: 0.8,
  },
});
