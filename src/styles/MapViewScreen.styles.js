import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F1EC",
  },

  mapCanvas: {
    flex: 1,
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#EDEDE8",
  },

  // MAPVIEW CHIẾM TOÀN BỘ KHUNG
  // Dùng width và height rõ ràng cho native MapView
  realMap: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 0,
    elevation: 0,
  },

  // THANH TÌM KIẾM
  topControls: {
    position: "absolute",
    top: 12,
    left: 14,
    right: 14,
    zIndex: 20,
    elevation: 20,
  },

  searchBar: {
    height: 48,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 7,
    elevation: 5,
    shadowColor: "#26204F",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  backButton: {
    width: 34,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  backArrow: {
    fontSize: 27,
    color: "#242337",
  },

  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 12,
    color: "#333147",
    paddingHorizontal: 6,
  },

  locationButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#F2F1FF",
    alignItems: "center",
    justifyContent: "center",
  },

  locationIcon: {
    color: "#625FF5",
    fontSize: 22,
  },

  // DANH MỤC
  categoryRow: {
    gap: 8,
    paddingTop: 12,
    paddingBottom: 6,
    paddingRight: 5,
  },

  categoryChip: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    elevation: 3,
  },

  categoryIcon: {
    fontSize: 15,
  },

  categoryText: {
    fontSize: 11,
    color: "#555366",
    fontWeight: "500",
  },

  // NÚT ZOOM
  zoomControls: {
    position: "absolute",
    right: 16,
    top: "36%",
    width: 44,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    elevation: 10,
    zIndex: 10,
    shadowColor: "#26204F",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    overflow: "hidden",
  },

  zoomButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  zoomButtonText: {
    fontSize: 27,
    color: "#625FF5",
    fontWeight: "500",
  },

  resetZoomText: {
    fontSize: 23,
    color: "#625FF5",
  },

  zoomDivider: {
    width: 28,
    height: 1,
    backgroundColor: "#EAE9F1",
  },

  // BỘ LỌC
  floatingFilter: {
    position: "absolute",
    right: 17,
    bottom: 145,
    width: 44,
    height: 44,
    borderRadius: 23,
    backgroundColor: "#625FF5",
    alignItems: "center",
    justifyContent: "center",
    elevation: 10,
    zIndex: 10,
  },

  floatingFilterText: {
    color: "#FFFFFF",
    fontSize: 23,
  },

  // THẺ SỰ KIỆN
  eventPreview: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 15,
    minHeight: 100,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    padding: 9,
    flexDirection: "row",
    alignItems: "center",
    elevation: 12,
    zIndex: 10,
    shadowColor: "#26204F",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },

  previewArtwork: {
    width: 67,
    height: 78,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  previewEmoji: {
    fontSize: 37,
  },

  previewInfo: {
    flex: 1,
    marginLeft: 10,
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
    fontWeight: "700",
    lineHeight: 17,
  },

  previewLocation: {
    color: "#9694A9",
    fontSize: 10,
    marginTop: 5,
  },

  previewBookmark: {
    alignSelf: "flex-start",
    color: "#E06F68",
    fontSize: 17,
    marginTop: 4,
  },

  // NÚT TÌM KIẾM
  openSearchButton: {
    position: "absolute",
    right: 17,
    top: "48%",
    width: 44,
    height: 44,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 10,
    zIndex: 10,
  },

  openSearchText: {
    color: "#625FF5",
    fontSize: 29,
  },

  // NÚT CHỈ ĐƯỜNG
  routeButton: {
    position: "absolute",
    left: 16,
    bottom: 125,
    backgroundColor: "#625FF5",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 10,
    zIndex: 15,
  },

  routeButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  // BẢNG CHỈ ĐƯỜNG
  routePanel: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 14,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    elevation: 20,
    zIndex: 30,
    shadowColor: "#26204F",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  routeTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#262439",
    marginBottom: 8,
  },

  routeLoading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 9,
  },

  routeDistance: {
    fontSize: 20,
    fontWeight: "700",
    color: "#625FF5",
    marginVertical: 8,
  },

  routeHint: {
    fontSize: 12,
    color: "#77758A",
    marginVertical: 8,
  },

  routeDescription: {
    fontSize: 10,
    color: "#92909F",
    marginBottom: 12,
  },

  routeActions: {
    flexDirection: "row",
    gap: 8,
  },

  startNavigationButton: {
    flex: 1,
    backgroundColor: "#625FF5",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  startNavigationText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  cancelRouteButton: {
    backgroundColor: "#EEEEF2",
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  cancelRouteText: {
    color: "#555366",
    fontSize: 12,
    fontWeight: "600",
  },
});
