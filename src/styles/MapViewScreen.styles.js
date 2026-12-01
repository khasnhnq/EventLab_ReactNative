import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F1EC",
  },

  mapCanvas: {
    flex: 1,
    backgroundColor: "#F0F0EB",
    overflow: "hidden",
  },

  mapBlocks: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#F1F1ED",
  },

  roadHorizontal: {
    position: "absolute",
    width: "120%",
    height: 28,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#EAEAE5",
    left: -20,
  },

  roadH1: {
    top: "19%",
    transform: [{ rotate: "-3deg" }],
  },

  roadH2: {
    top: "35%",
    transform: [{ rotate: "4deg" }],
  },

  roadH3: {
    top: "51%",
    transform: [{ rotate: "-7deg" }],
  },

  roadH4: {
    top: "67%",
    transform: [{ rotate: "3deg" }],
  },

  roadH5: {
    top: "82%",
    transform: [{ rotate: "-5deg" }],
  },

  roadVertical: {
    position: "absolute",
    height: "125%",
    width: 25,
    backgroundColor: "#FFFFFF",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#EAEAE5",
    top: -35,
  },

  roadV1: {
    left: "12%",
    transform: [{ rotate: "5deg" }],
  },

  roadV2: {
    left: "32%",
    transform: [{ rotate: "-6deg" }],
  },

  roadV3: {
    left: "53%",
    transform: [{ rotate: "8deg" }],
  },

  roadV4: {
    left: "74%",
    transform: [{ rotate: "-4deg" }],
  },

  roadV5: {
    left: "92%",
    transform: [{ rotate: "6deg" }],
  },

  streetLabel: {
    position: "absolute",
    color: "#A3A49D",
    fontSize: 10,
    letterSpacing: 2,
  },

  streetOne: {
    top: "39%",
    left: "60%",
  },

  streetTwo: {
    top: "42%",
    left: "61%",
  },

  streetThree: {
    top: "66%",
    left: "18%",
    transform: [{ rotate: "-20deg" }],
  },

  streetFour: {
    top: "77%",
    left: "56%",
  },

  topControls: {
    position: "absolute",
    top: 12,
    left: 14,
    right: 14,
  },

  searchBar: {
    height: 46,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    elevation: 3,
    shadowColor: "#26204F",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  backButton: {
    width: 30,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  backArrow: {
    fontSize: 25,
    color: "#242337",
  },

  searchInput: {
    flex: 1,
    height: 42,
    fontSize: 11,
    color: "#333147",
    paddingHorizontal: 5,
  },

  locationButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#F2F1FF",
    alignItems: "center",
    justifyContent: "center",
  },

  locationIcon: {
    color: "#625FF5",
    fontSize: 21,
  },

  categoryRow: {
    gap: 7,
    paddingTop: 12,
    paddingBottom: 5,
  },

  categoryChip: {
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    elevation: 2,
  },

  categoryIcon: {
    fontSize: 15,
  },

  categoryText: {
    fontSize: 10,
    color: "#555366",
  },

  mapMarker: {
    position: "absolute",
    width: 31,
    height: 31,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#26204F",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  markerText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  floatingFilter: {
    position: "absolute",
    right: 17,
    bottom: 145,
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: "#625FF5",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },

  floatingFilterText: {
    color: "#FFFFFF",
    fontSize: 23,
  },

  eventPreview: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 15,
    minHeight: 96,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    padding: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#26204F",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },

  previewArtwork: {
    width: 65,
    height: 75,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  previewEmoji: {
    fontSize: 37,
  },

  previewInfo: {
    flex: 1,
    marginLeft: 9,
    marginRight: 5,
  },

  previewDate: {
    color: "#625FF5",
    fontSize: 9,
    marginBottom: 5,
  },

  previewTitle: {
    color: "#262439",
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 16,
  },

  previewLocation: {
    color: "#9694A9",
    fontSize: 9,
    marginTop: 5,
  },

  previewBookmark: {
    alignSelf: "flex-start",
    color: "#E06F68",
    fontSize: 17,
    marginTop: 4,
  },

  openSearchButton: {
    position: "absolute",
    right: 17,
    top: "45%",
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  openSearchText: {
    color: "#625FF5",
    fontSize: 29,
  },
});
