import { useState } from "react";

import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { styles } from "../styles/MapViewScreen.styles";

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
];

const CATEGORIES = [
  { id: "Sports", icon: "◉", color: "#E87565" },
  { id: "Music", icon: "♫", color: "#625FF5" },
  { id: "Food", icon: "♨", color: "#65C99A" },
  { id: "Art", icon: "✿", color: "#68C6E9" },
];

export default function MapViewScreen({
  onBack,
  onOpenSearch,
  onOpenFilter,
  onOpenEventDetails,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[0]);

  const visibleEvents = EVENTS.filter((event) => {
    const matchesCategory = category === "All" || event.category === category;

    const query = search.trim().toLowerCase();

    const matchesSearch =
      !query ||
      event.title.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const pickEvent = (event) => {
    setSelectedEvent(event);

    if (event && !visibleEvents.some((item) => item.id === event.id)) {
      return;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mapCanvas}>
        {/* Các đường phố mô phỏng */}
        <View style={styles.mapBlocks} />

        <View style={[styles.roadHorizontal, styles.roadH1]} />
        <View style={[styles.roadHorizontal, styles.roadH2]} />
        <View style={[styles.roadHorizontal, styles.roadH3]} />
        <View style={[styles.roadHorizontal, styles.roadH4]} />
        <View style={[styles.roadHorizontal, styles.roadH5]} />

        <View style={[styles.roadVertical, styles.roadV1]} />
        <View style={[styles.roadVertical, styles.roadV2]} />
        <View style={[styles.roadVertical, styles.roadV3]} />
        <View style={[styles.roadVertical, styles.roadV4]} />
        <View style={[styles.roadVertical, styles.roadV5]} />

        <Text style={[styles.streetLabel, styles.streetOne]}>NORTH EAST</Text>
        <Text style={[styles.streetLabel, styles.streetTwo]}>NORTHEAST</Text>
        <Text style={[styles.streetLabel, styles.streetThree]}>8th Street</Text>
        <Text style={[styles.streetLabel, styles.streetFour]}>NE 8th St</Text>

        {/* Thanh tìm kiếm phía trên */}
        <View style={styles.topControls}>
          <View style={styles.searchBar}>
            <Pressable onPress={onBack} style={styles.backButton}>
              <Text style={styles.backArrow}>‹</Text>
            </Pressable>

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="#A5A3B2"
              style={styles.searchInput}
              returnKeyType="search"
              onSubmitEditing={() => onOpenSearch?.(search)}
            />

            <Pressable
              onPress={() =>
                Alert.alert(
                  "Location",
                  "Vị trí hiện tại trong bản demo: New York, USA."
                )
              }
              style={styles.locationButton}
            >
              <Text style={styles.locationIcon}>◎</Text>
            </Pressable>
          </View>

          {/* Danh mục */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {CATEGORIES.map((item) => (
              <Pressable
                key={item.id}
                onPress={() =>
                  setCategory((previous) =>
                    previous === item.id ? "All" : item.id
                  )
                }
                style={[
                  styles.categoryChip,
                  category === item.id && {
                    backgroundColor: item.color,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryIcon,
                    category === item.id && { color: "#FFFFFF" },
                    category !== item.id && { color: item.color },
                  ]}
                >
                  {item.icon}
                </Text>

                <Text
                  style={[
                    styles.categoryText,
                    category === item.id && { color: "#FFFFFF" },
                  ]}
                >
                  {item.id}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Điểm đánh dấu sự kiện */}
        {visibleEvents.map((event, index) => {
          const markerPositions = [
            { top: "28%", left: "55%" },
            { top: "42%", left: "25%" },
            { top: "52%", left: "70%" },
            { top: "62%", left: "37%" },
          ];

          return (
            <Pressable
              key={event.id}
              onPress={() => pickEvent(event)}
              style={[
                styles.mapMarker,
                markerPositions[index % markerPositions.length],
                {
                  backgroundColor: event.accent,
                  borderWidth: selectedEvent.id === event.id ? 3 : 0,
                  borderColor: "#FFFFFF",
                },
              ]}
            >
              <Text style={styles.markerText}>
                {event.category === "Music"
                  ? "♫"
                  : event.category === "Food"
                  ? "♨"
                  : event.category === "Sports"
                  ? "◉"
                  : "✿"}
              </Text>
            </Pressable>
          );
        })}

        {/* Nút bộ lọc */}
        <Pressable style={styles.floatingFilter} onPress={onOpenFilter}>
          <Text style={styles.floatingFilterText}>☷</Text>
        </Pressable>

        {/* Thẻ xem trước */}
        {selectedEvent && (
          <Pressable
            style={styles.eventPreview}
            onPress={() => onOpenEventDetails?.(selectedEvent)}
          >
            <View
              style={[
                styles.previewArtwork,
                { backgroundColor: selectedEvent.background },
              ]}
            >
              <Text style={styles.previewEmoji}>{selectedEvent.artwork}</Text>
            </View>

            <View style={styles.previewInfo}>
              <Text style={styles.previewDate}>
                {selectedEvent.date} {selectedEvent.month} ·{" "}
                {selectedEvent.time}
              </Text>

              <Text style={styles.previewTitle} numberOfLines={2}>
                {selectedEvent.title}
              </Text>

              <Text style={styles.previewLocation} numberOfLines={1}>
                ● {selectedEvent.location}
              </Text>
            </View>

            <Text style={styles.previewBookmark}>▮</Text>
          </Pressable>
        )}

        {/* Nút mở tìm kiếm toàn màn hình */}
        <Pressable
          style={styles.openSearchButton}
          onPress={() => onOpenSearch?.(search)}
        >
          <Text style={styles.openSearchText}>⌕</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
