import { useMemo, useState } from "react";

import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { styles } from "../styles/HomeScreen.styles";

const CATEGORIES = [
  { id: "Sports", icon: "◉", color: "#E87565" },
  { id: "Music", icon: "♫", color: "#E6A16A" },
  { id: "Food", icon: "♨", color: "#65D5A0" },
  { id: "Art", icon: "✿", color: "#68C6E9" },
];

const EVENTS = [
  {
    id: "1",
    title: "International Band Music Concert",
    category: "Music",
    date: "10",
    month: "JUNE",
    time: "4:00PM - 9:00PM",
    location: "36 Guild Street London, UK",
    artwork: "🎸",
    background: "#F8E4D9",
    accent: "#E58C8A",
    attendees: 20,
  },
  {
    id: "2",
    title: "Jo Malone London’s Mother’s Day",
    category: "Art",
    date: "12",
    month: "JUNE",
    time: "2:00PM - 6:00PM",
    location: "Radius Gallery, London, UK",
    artwork: "🌷",
    background: "#D0E9FF",
    accent: "#6DAFEA",
    attendees: 15,
  },
  {
    id: "3",
    title: "Women’s Leadership Conference",
    category: "Sports",
    date: "18",
    month: "JUNE",
    time: "9:00AM - 4:00PM",
    location: "Gala Convention Center",
    artwork: "🎤",
    background: "#E9DDFE",
    accent: "#9B80E8",
    attendees: 35,
  },
  {
    id: "4",
    title: "Food Festival Weekend",
    category: "Food",
    date: "22",
    month: "JUNE",
    time: "11:00AM - 8:00PM",
    location: "Central Park, London, UK",
    artwork: "🍰",
    background: "#DDF5E7",
    accent: "#69C998",
    attendees: 28,
  },
  {
    id: "5",
    title: "International Gala Music Festival",
    category: "Music",
    date: "25",
    month: "JUNE",
    time: "6:00PM - 10:00PM",
    location: "Central Park, London, UK",
    artwork: "🎉",
    background: "#D7F2E9",
    accent: "#69C998",
    attendees: 40,
  },
];

// Nút chọn danh mục
function CategoryChip({ category, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.categoryChip,
        { backgroundColor: category.color },
        !selected && styles.categoryChipInactive,
      ]}
    >
      <Text
        style={[styles.categoryIcon, !selected && { color: category.color }]}
      >
        {category.icon}
      </Text>

      <Text style={[styles.categoryLabel, !selected && { color: "#48465A" }]}>
        {category.id}
      </Text>
    </Pressable>
  );
}

// Minh họa sự kiện
function EventArtwork({ event }) {
  return (
    <View style={[styles.eventArtwork, { backgroundColor: event.background }]}>
      <View style={[styles.artworkCircle, { backgroundColor: event.accent }]} />

      <Text style={styles.artworkEmoji}>{event.artwork}</Text>

      <View style={styles.dateBadge}>
        <Text style={styles.dateNumber}>{event.date}</Text>

        <Text style={styles.dateMonth}>{event.month}</Text>
      </View>
    </View>
  );
}

// Thẻ sự kiện
function EventCard({ event, saved, onToggleSaved, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.eventCard, pressed && styles.cardPressed]}
    >
      <View style={styles.artworkContainer}>
        <EventArtwork event={event} />

        <Pressable
          onPress={() => onToggleSaved()}
          style={styles.bookmarkButton}
          accessibilityRole="button"
          accessibilityLabel={saved ? "Bỏ lưu sự kiện" : "Lưu sự kiện"}
        >
          <Text style={styles.bookmarkText}>{saved ? "♥" : "▮"}</Text>
        </Pressable>
      </View>

      <Text style={styles.eventTitle} numberOfLines={2}>
        {event.title}
      </Text>

      <View style={styles.attendeesRow}>
        <Text>👩🏻 👨🏽 👩🏼</Text>

        <Text style={styles.attendeesCount}>+{event.attendees} Going</Text>
      </View>

      <View style={styles.locationRow}>
        <Text style={styles.locationPin}>●</Text>

        <Text style={styles.eventLocation} numberOfLines={1}>
          {event.location}
        </Text>
      </View>
    </Pressable>
  );
}

// Tiêu đề từng khu vực
function SectionHeading({ title, onSeeAll }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <Pressable onPress={onSeeAll} accessibilityRole="button">
        <Text style={styles.seeAll}>See All ›</Text>
      </Pressable>
    </View>
  );
}

// Thanh điều hướng dưới cùng
function BottomNavigation({ activeTab, onChangeTab, onCreate }) {
  const tabs = [
    { id: "Explore", icon: "◈" },
    { id: "Events", icon: "▦" },
    { id: "Map", icon: "●" },
    { id: "Profile", icon: "♟" },
  ];

  return (
    <View style={styles.bottomNavigation}>
      {tabs.slice(0, 2).map((tab) => (
        <Pressable
          key={tab.id}
          onPress={() => onChangeTab(tab.id)}
          style={styles.bottomTab}
        >
          <Text
            style={[
              styles.bottomTabIcon,
              activeTab === tab.id && styles.bottomTabActive,
            ]}
          >
            {tab.icon}
          </Text>

          <Text
            style={[
              styles.bottomTabLabel,
              activeTab === tab.id && styles.bottomTabActive,
            ]}
          >
            {tab.id}
          </Text>
        </Pressable>
      ))}

      <Pressable
        onPress={onCreate}
        style={styles.createButton}
        accessibilityRole="button"
        accessibilityLabel="Tạo sự kiện"
      >
        <Text style={styles.createButtonText}>＋</Text>
      </Pressable>

      {tabs.slice(2).map((tab) => (
        <Pressable
          key={tab.id}
          onPress={() => onChangeTab(tab.id)}
          style={styles.bottomTab}
        >
          <Text
            style={[
              styles.bottomTabIcon,
              activeTab === tab.id && styles.bottomTabActive,
            ]}
          >
            {tab.icon}
          </Text>

          <Text
            style={[
              styles.bottomTabLabel,
              activeTab === tab.id && styles.bottomTabActive,
            ]}
          >
            {tab.id}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function HomeScreen({
  initialFilters,
  onOpenMenu,
  onOpenNotifications,
  onOpenInviteFriends,
  onOpenSearch,
  onOpenFilter,
  onOpenMap,
  onOpenEvents,
  onOpenEventDetails,
  onNavigateTab,
}) {
  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(
    initialFilters?.categories?.[0] || "All"
  );

  const [savedEvents, setSavedEvents] = useState([]);

  const [activeTab, setActiveTab] = useState("Explore");

  // Lọc dữ liệu sự kiện
  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return EVENTS.filter((event) => {
      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;

      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  // Mở tab tương ứng
  const changeTab = (tab) => {
    setActiveTab(tab);
    onNavigateTab?.(tab);
  };

  // Mở chi tiết sự kiện
  const openEvent = (event) => {
    onOpenEventDetails?.(event);
  };

  // Lưu hoặc bỏ lưu sự kiện
  const toggleSavedEvent = (id) => {
    setSavedEvents((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Mở Notification
  const openNotifications = () => {
    if (onOpenNotifications) {
      onOpenNotifications();
    } else {
      Alert.alert(
        "Notification",
        "Bạn cần kết nối onOpenNotifications trong App.js."
      );
    }
  };

  // Mở Invite Friend
  const openInviteFriends = () => {
    if (onOpenInviteFriends) {
      onOpenInviteFriends();
    } else {
      Alert.alert(
        "Invite Friend",
        "Bạn cần kết nối onOpenInviteFriends trong App.js."
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.statusRow}>
          <Text style={styles.statusTime}>9:41</Text>
          <Text style={styles.statusIcons}>▮ ▴ ▰</Text>
        </View>

        <View style={styles.headerTopRow}>
          {/* Menu */}
          <Pressable onPress={onOpenMenu} style={styles.headerIconButton}>
            <Text style={styles.headerIconText}>☰</Text>
          </Pressable>

          {/* Vị trí */}
          <Pressable style={styles.locationSelector} onPress={onOpenMap}>
            <Text style={styles.locationCaption}>Current Location⌄</Text>

            <Text style={styles.currentLocation}>New York, USA</Text>
          </Pressable>

          {/* ĐÂY LÀ NÚT MỞ NOTIFICATION */}
          <Pressable
            style={styles.notificationButton}
            onPress={openNotifications}
            accessibilityRole="button"
            accessibilityLabel="Mở thông báo"
          >
            <Text style={styles.headerIconText}>♧</Text>
          </Pressable>
        </View>

        {/* SEARCH */}
        <View style={styles.searchRow}>
          <Pressable
            onPress={() => onOpenSearch?.(search)}
            style={{
              width: 31,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={styles.searchIcon}>⌕</Text>
          </Pressable>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search..."
            placeholderTextColor="#BDBAFB"
            style={styles.searchInput}
            returnKeyType="search"
            onSubmitEditing={() => onOpenSearch?.(search)}
          />

          <Pressable style={styles.filterButton} onPress={onOpenFilter}>
            <Text style={styles.filterIcon}>☷</Text>
            <Text style={styles.filterText}>Filters</Text>
          </Pressable>
        </View>

        {/* CATEGORIES */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {CATEGORIES.map((category) => (
            <CategoryChip
              key={category.id}
              category={category}
              selected={selectedCategory === category.id}
              onPress={() =>
                setSelectedCategory((previous) =>
                  previous === category.id ? "All" : category.id
                )
              }
            />
          ))}
        </ScrollView>
      </View>

      {/* MAIN CONTENT */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <SectionHeading title="Upcoming Events" onSeeAll={onOpenEvents} />

        {/* Danh sách sự kiện sắp diễn ra */}
        {filteredEvents.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.eventList}
          >
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                saved={savedEvents.includes(event.id)}
                onToggleSaved={() => toggleSavedEvent(event.id)}
                onPress={() => openEvent(event)}
              />
            ))}
          </ScrollView>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>⌕</Text>

            <Text style={styles.emptyTitle}>No events found</Text>

            <Text style={styles.emptyDescription}>
              Try another keyword or category.
            </Text>

            <Pressable
              onPress={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              style={styles.resetButton}
            >
              <Text style={styles.resetButtonText}>Reset filters</Text>
            </Pressable>
          </View>
        )}

        {/* ĐÂY LÀ NÚT MỞ INVITE FRIEND */}
        <Pressable
          style={styles.inviteBanner}
          onPress={openInviteFriends}
          accessibilityRole="button"
          accessibilityLabel="Mời bạn bè"
        >
          <View style={styles.inviteTextContent}>
            <Text style={styles.inviteTitle}>Invite your friends</Text>

            <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>

            <View style={styles.inviteButton}>
              <Text style={styles.inviteButtonText}>INVITE</Text>
            </View>
          </View>

          <Text style={styles.giftIllustration}>🎁</Text>
        </Pressable>

        {/* SỰ KIỆN GẦN BẠN */}
        <SectionHeading title="Nearby You" onSeeAll={onOpenEvents} />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.eventList}
        >
          {EVENTS.slice(1).map((event) => (
            <EventCard
              key={`nearby-${event.id}`}
              event={event}
              saved={savedEvents.includes(event.id)}
              onToggleSaved={() => toggleSavedEvent(event.id)}
              onPress={() => openEvent(event)}
            />
          ))}
        </ScrollView>

        <View style={styles.bottomSpace} />
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <BottomNavigation
        activeTab={activeTab}
        onChangeTab={changeTab}
        onCreate={() =>
          Alert.alert(
            "Create Event",
            "Chức năng tạo sự kiện sẽ được bổ sung sau."
          )
        }
      />
    </SafeAreaView>
  );
}
