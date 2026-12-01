import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F6F5F8",
  },

  backButton: {
    width: 29,
    height: 38,
    justifyContent: "center",
  },

  backArrow: {
    color: "#171526",
    fontSize: 31,
    lineHeight: 34,
  },

  heading: {
    flex: 1,
    color: "#1D1B30",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 5,
  },

  headerAction: {
    width: 33,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  searchIcon: {
    color: "#1D1B30",
    fontSize: 24,
  },

  moreIcon: {
    color: "#1D1B30",
    fontSize: 25,
  },

  segmentContainer: {
    height: 40,
    marginHorizontal: 18,
    marginTop: 11,
    marginBottom: 8,
    padding: 4,
    borderRadius: 22,
    backgroundColor: "#F4F4F6",
    flexDirection: "row",
  },

  segment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 19,
  },

  segmentActive: {
    backgroundColor: "#FFFFFF",
    elevation: 2,
    shadowColor: "#28204C",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },

  segmentText: {
    color: "#A5A3B2",
    fontSize: 10,
  },

  segmentTextActive: {
    color: "#625FF5",
  },

  list: {
    flex: 1,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingTop: 3,
    paddingBottom: 22,
    gap: 10,
  },

  eventCard: {
    minHeight: 83,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    padding: 7,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#28204C",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },

  eventCardPressed: {
    opacity: 0.8,
  },

  eventImage: {
    width: 66,
    height: 70,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  eventEmoji: {
    fontSize: 35,
  },

  eventInfo: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 2,
  },

  eventDate: {
    color: "#625FF5",
    fontSize: 8,
    marginBottom: 4,
  },

  eventTitle: {
    color: "#27253B",
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "600",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  locationPin: {
    color: "#B7B5C6",
    fontSize: 8,
    marginRight: 4,
  },

  locationText: {
    color: "#9694A7",
    fontSize: 8,
    flex: 1,
  },

  rowChevron: {
    color: "#C2C0CE",
    fontSize: 22,
    marginLeft: 4,
  },
});
