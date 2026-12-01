import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  searchIconButton: {
    width: 31,
    alignItems: "center",
    justifyContent: "center",
  },

  header: {
    backgroundColor: "#5148E7",
    paddingHorizontal: 22,
    paddingBottom: 22,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },

  statusRow: {
    height: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 5,
  },

  statusTime: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  statusIcons: {
    color: "#FFFFFF",
    fontSize: 12,
  },

  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 9,
  },

  headerIconButton: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  headerIconText: {
    color: "#FFFFFF",
    fontSize: 27,
  },

  locationSelector: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 4,
  },

  locationCaption: {
    color: "#C9C5FF",
    fontSize: 11,
    marginBottom: 4,
  },

  currentLocation: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "500",
  },

  notificationButton: {
    backgroundColor: "rgba(255,255,255,0.16)",
    borderRadius: 22,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    height: 43,
  },

  searchIcon: {
    color: "#FFFFFF",
    fontSize: 28,
    width: 31,
    textAlign: "center",
  },

  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    height: 43,
    paddingHorizontal: 6,
  },

  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.17)",
    paddingHorizontal: 10,
    height: 34,
    borderRadius: 20,
  },

  filterIcon: {
    color: "#FFFFFF",
    fontSize: 16,
    marginRight: 5,
  },

  filterText: {
    color: "#FFFFFF",
    fontSize: 11,
  },

  categoryList: {
    paddingTop: 18,
    paddingBottom: 2,
    gap: 9,
  },

  categoryChip: {
    minWidth: 104,
    height: 42,
    borderRadius: 24,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    elevation: 3,
  },

  categoryChipInactive: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EEF7",
  },

  categoryIcon: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },

  categoryLabel: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "500",
  },

  content: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  contentContainer: {
    paddingTop: 21,
    paddingBottom: 12,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 22,
    marginBottom: 15,
  },

  sectionTitle: {
    color: "#39364F",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: -0.3,
  },

  seeAll: {
    color: "#8C8AA1",
    fontSize: 13,
  },

  eventList: {
    paddingHorizontal: 22,
    paddingBottom: 8,
    gap: 14,
  },

  eventCard: {
    width: 238,
    padding: 10,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    shadowColor: "#26204F",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 13,
    elevation: 3,
  },

  cardPressed: {
    opacity: 0.86,
  },

  artworkContainer: {
    position: "relative",
  },

  eventArtwork: {
    height: 146,
    borderRadius: 13,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },

  artworkCircle: {
    position: "absolute",
    width: 125,
    height: 125,
    borderRadius: 70,
    opacity: 0.2,
    left: "23%",
    top: 15,
  },

  artworkEmoji: {
    fontSize: 78,
    textAlign: "center",
  },

  dateBadge: {
    position: "absolute",
    top: 9,
    left: 9,
    width: 42,
    height: 49,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.92)",
    alignItems: "center",
    justifyContent: "center",
  },

  dateNumber: {
    color: "#E56B62",
    fontSize: 18,
    fontWeight: "700",
  },

  dateMonth: {
    color: "#E56B62",
    fontSize: 9,
    marginTop: 1,
  },

  bookmarkButton: {
    position: "absolute",
    top: 9,
    right: 9,
    width: 29,
    height: 31,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },

  bookmarkText: {
    color: "#E06F68",
    fontSize: 18,
    fontWeight: "700",
  },

  eventTitle: {
    color: "#16151F",
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 21,
    marginTop: 12,
    minHeight: 42,
  },

  attendeesRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
    marginBottom: 8,
  },

  avatarOne: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    backgroundColor: "#E5DFF8",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  avatarOverlap: {
    marginLeft: -7,
  },

  attendeesCount: {
    color: "#625AF5",
    fontSize: 11,
    fontWeight: "500",
    marginLeft: 8,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  locationPin: {
    color: "#B7B5C8",
    fontSize: 12,
  },

  eventLocation: {
    color: "#9694A9",
    fontSize: 11,
    flex: 1,
  },

  emptyState: {
    marginHorizontal: 22,
    minHeight: 190,
    borderRadius: 16,
    backgroundColor: "#F8F8FC",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    marginBottom: 18,
  },

  emptyIcon: {
    color: "#625AF5",
    fontSize: 35,
  },

  emptyTitle: {
    color: "#28263D",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 8,
  },

  emptyDescription: {
    color: "#9290A3",
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
  },

  resetButton: {
    backgroundColor: "#625AF5",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 9,
    marginTop: 12,
  },

  resetButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },

  inviteBanner: {
    minHeight: 133,
    marginHorizontal: 22,
    marginTop: 17,
    marginBottom: 31,
    padding: 17,
    borderRadius: 15,
    backgroundColor: "#DDFBFC",
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },

  inviteTextContent: {
    flex: 1,
    zIndex: 1,
  },

  inviteTitle: {
    color: "#18172B",
    fontSize: 17,
    fontWeight: "600",
  },

  inviteSubtitle: {
    color: "#74728B",
    fontSize: 13,
    marginTop: 7,
  },

  inviteButton: {
    marginTop: 14,
    minWidth: 79,
    height: 35,
    borderRadius: 7,
    backgroundColor: "#6DE9F2",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
  },

  inviteButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 12,
  },

  giftIllustration: {
    fontSize: 76,
    marginLeft: -3,
  },

  bottomNavigation: {
    minHeight: 68,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F4F3F8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 8,
    paddingBottom: 4,
  },

  bottomTab: {
    flex: 1,
    height: 57,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },

  bottomTabIcon: {
    color: "#C5C4D0",
    fontSize: 22,
  },

  bottomTabLabel: {
    color: "#C5C4D0",
    fontSize: 10,
  },

  bottomTabActive: {
    color: "#625AF5",
  },

  createButton: {
    width: 51,
    height: 51,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#625AF5",
    marginHorizontal: 7,
    marginTop: -26,
    shadowColor: "#625AF5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 9,
    elevation: 7,
  },

  createButtonText: {
    color: "#FFFFFF",
    fontSize: 30,
    lineHeight: 34,
    fontWeight: "300",
  },

  bottomSpace: {
    height: 10,
  },
});
