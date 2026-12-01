import { useMemo, useState } from "react";

import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { styles } from "../styles/SearchScreen.styles";

const EVENTS = [
  {
    id: "1",
    title: "A Virtual Evening of Smooth Jazz",
    category: "Music",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "Lot 13 · Oakland, CA",
    artwork: "🎸",
    background: "#31206E",
  },
  {
    id: "2",
    title: "Jo Malone London’s Mother’s Day",
    category: "Art",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "Radius Gallery, London, UK",
    artwork: "🌷",
    background: "#F8E4D9",
  },
  {
    id: "3",
    title: "Women’s Leadership Conference",
    category: "Sports",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "53 Bush St · San Francisco, CA",
    artwork: "🎤",
    background: "#E9DDFE",
  },
  {
    id: "4",
    title: "International Kids Safe Parents Night Out",
    category: "Food",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "San Francisco, CA",
    artwork: "🧒🏻",
    background: "#CDE0FF",
  },
  {
    id: "5",
    title: "International Gala Music Festival",
    category: "Music",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "Longboard Margarita Bar",
    artwork: "🎉",
    background: "#DDF5E7",
  },
];

export default function SearchScreen({
  initialQuery = "",
  onBack,
  onOpenFilter,
  onOpenEventDetails,
}) {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    if (!keyword) {
      return EVENTS;
    }

    return EVENTS.filter(
      (event) =>
        event.title.toLowerCase().includes(keyword) ||
        event.location.toLowerCase().includes(keyword) ||
        event.category.toLowerCase().includes(keyword)
    );
  }, [query]);

  const makeEventCompatible = (event) => ({
    ...event,
    date: event.date,
    month: "JUNE",
    time: "2:00PM - 6:00PM",
    attendees: 20,
    accent: "#E58C8A",
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Pressable onPress={onBack} style={styles.backButton}>
            <Text style={styles.backArrow}>‹</Text>
          </Pressable>

          <Text style={styles.heading}>Search</Text>
        </View>

        <View style={styles.searchRow}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search..."
            placeholderTextColor="#A6A3B4"
            style={styles.searchInput}
            autoFocus
            returnKeyType="search"
          />

          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")} style={styles.clearButton}>
              <Text style={styles.clearText}>×</Text>
            </Pressable>
          )}

          <Pressable onPress={onOpenFilter} style={styles.filterButton}>
            <Text style={styles.filterIcon}>☷</Text>
            <Text style={styles.filterText}>Filters</Text>
          </Pressable>
        </View>
      </View>

      {/* Danh sách kết quả */}
      <ScrollView
        style={styles.resultsScroll}
        contentContainerStyle={styles.resultsContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {results.length > 0 ? (
          results.map((event) => (
            <Pressable
              key={event.id}
              onPress={() => onOpenEventDetails?.(makeEventCompatible(event))}
              style={({ pressed }) => [
                styles.eventRow,
                pressed && styles.eventRowPressed,
              ]}
            >
              <View
                style={[
                  styles.eventArtwork,
                  { backgroundColor: event.background },
                ]}
              >
                <Text style={styles.artworkEmoji}>{event.artwork}</Text>
              </View>

              <View style={styles.eventInfo}>
                <Text style={styles.eventDate}>{event.date}</Text>

                <Text style={styles.eventTitle} numberOfLines={2}>
                  {event.title}
                </Text>

                <View style={styles.locationRow}>
                  <Text style={styles.locationPin}>●</Text>

                  <Text numberOfLines={1} style={styles.locationText}>
                    {event.location}
                  </Text>
                </View>
              </View>

              <Text style={styles.rowChevron}>›</Text>
            </Pressable>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>⌕</Text>

            <Text style={styles.emptyTitle}>No events found</Text>

            <Text style={styles.emptyDescription}>
              Try searching for another event or location.
            </Text>

            <Pressable style={styles.resetButton} onPress={() => setQuery("")}>
              <Text style={styles.resetButtonText}>Clear search</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
