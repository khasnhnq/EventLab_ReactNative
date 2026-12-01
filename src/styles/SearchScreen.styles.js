import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 13,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F5F4F8",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    height: 38,
  },

  backButton: {
    width: 30,
    height: 36,
    justifyContent: "center",
    alignItems: "flex-start",
  },

  backArrow: {
    fontSize: 31,
    lineHeight: 34,
    color: "#171526",
  },

  heading: {
    color: "#1D1B30",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 5,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    height: 43,
  },

  searchIcon: {
    color: "#625FF5",
    fontSize: 25,
    marginRight: 5,
  },

  searchInput: {
    flex: 1,
    height: 43,
    color: "#29273D",
    fontSize: 14,
    paddingHorizontal: 4,
  },

  clearButton: {
    width: 25,
    alignItems: "center",
    justifyContent: "center",
  },

  clearText: {
    fontSize: 23,
    color: "#8D8A9F",
  },

  filterButton: {
    height: 31,
    borderRadius: 17,
    paddingHorizontal: 10,
    backgroundColor: "#625FF5",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  filterIcon: {
    color: "#FFFFFF",
    fontSize: 15,
    marginRight: 4,
  },

  filterText: {
    color: "#FFFFFF",
    fontSize: 10,
  },

  resultsScroll: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  resultsContainer: {
    paddingHorizontal: 17,
    paddingTop: 8,
    paddingBottom: 25,
    gap: 10,
  },

  eventRow: {
    minHeight: 94,
    padding: 8,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#28204C",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 9,
    elevation: 2,
  },

  eventRowPressed: {
    opacity: 0.8,
  },

  eventArtwork: {
    width: 67,
    height: 78,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  artworkEmoji: {
    fontSize: 39,
  },

  eventInfo: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 2,
  },

  eventDate: {
    color: "#625FF5",
    fontSize: 8,
    fontWeight: "500",
    marginBottom: 5,
  },

  eventTitle: {
    color: "#242237",
    fontSize: 11,
    fontWeight: "600",
    lineHeight: 15,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  locationPin: {
    color: "#B9B7C8",
    fontSize: 9,
    marginRight: 4,
  },

  locationText: {
    flex: 1,
    color: "#9996A9",
    fontSize: 9,
  },

  rowChevron: {
    color: "#C1BED0",
    fontSize: 22,
    marginLeft: 4,
  },

  emptyState: {
    minHeight: 300,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  emptyIcon: {
    color: "#625FF5",
    fontSize: 45,
  },

  emptyTitle: {
    color: "#28263D",
    fontSize: 17,
    fontWeight: "600",
    marginTop: 12,
  },

  emptyDescription: {
    color: "#9290A3",
    fontSize: 12,
    marginTop: 7,
    textAlign: "center",
  },

  resetButton: {
    backgroundColor: "#625FF5",
    borderRadius: 9,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 16,
  },

  resetButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
