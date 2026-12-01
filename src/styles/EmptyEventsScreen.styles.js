import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    height: 52,
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: 32,
    height: 38,
    justifyContent: "center",
  },

  backArrow: {
    color: "#19172D",
    fontSize: 31,
    lineHeight: 34,
  },

  heading: {
    flex: 1,
    color: "#1D1B30",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 4,
  },

  moreButton: {
    width: 35,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  moreIcon: {
    color: "#28263A",
    fontSize: 25,
  },

  segmentContainer: {
    height: 42,
    marginHorizontal: 22,
    marginTop: 3,
    padding: 4,
    borderRadius: 23,
    backgroundColor: "#F5F5F7",
    flexDirection: "row",
  },

  segment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },

  segmentActive: {
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#28204C",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },

  segmentText: {
    color: "#A4A2B0",
    fontSize: 10,
  },

  segmentTextActive: {
    color: "#625FF5",
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 20,
  },

  emptyIllustration: {
    width: 184,
    height: 152,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },

  calendarBody: {
    width: 108,
    height: 89,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3E8F5",
    paddingTop: 24,
    paddingHorizontal: 9,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    justifyContent: "center",
    elevation: 3,
  },

  calendarTop: {
    position: "absolute",
    top: 24,
    width: 108,
    height: 25,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: "#E74E67",
    zIndex: 2,
  },

  calendarRingLeft: {
    position: "absolute",
    top: -7,
    left: 18,
    width: 7,
    height: 19,
    borderRadius: 4,
    backgroundColor: "#B6CCFF",
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },

  calendarRingRight: {
    position: "absolute",
    top: -7,
    right: 18,
    width: 7,
    height: 19,
    borderRadius: 4,
    backgroundColor: "#B6CCFF",
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },

  calendarDate: {
    width: 10,
    height: 9,
    borderRadius: 2,
    backgroundColor: "#4858A5",
  },

  calendarDateSelected: {
    backgroundColor: "#66B7F6",
  },

  clockCircle: {
    position: "absolute",
    right: 18,
    bottom: 3,
    width: 54,
    height: 54,
    borderRadius: 28,
    backgroundColor: "#D3E8FF",
    borderWidth: 5,
    borderColor: "#5992EB",
    alignItems: "center",
    justifyContent: "center",
  },

  clockHandVertical: {
    position: "absolute",
    width: 3,
    height: 15,
    top: 8,
    backgroundColor: "#4B75BF",
    borderRadius: 2,
  },

  clockHandHorizontal: {
    position: "absolute",
    width: 12,
    height: 3,
    left: 21,
    top: 22,
    backgroundColor: "#4B75BF",
    borderRadius: 2,
    transform: [{ rotate: "15deg" }],
  },

  emptyTitle: {
    color: "#25233B",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },

  emptyDescription: {
    color: "#9290A3",
    fontSize: 12,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 9,
  },

  bottomContainer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 20,
  },

  exploreButton: {
    height: 48,
    borderRadius: 11,
    backgroundColor: "#625FF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    elevation: 4,
    shadowColor: "#625FF5",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.18,
    shadowRadius: 9,
  },

  exploreButtonText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
  },

  arrowCircle: {
    position: "absolute",
    right: 9,
    width: 22,
    height: 22,
    borderRadius: 12,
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
    opacity: 0.8,
  },
});
