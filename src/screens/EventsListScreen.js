import { useState } from "react";

import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

import { styles } from "../styles/EventsListScreen.styles";

const EVENTS = [
  {
    id: "1",
    title: "Jo Malone London’s Mother’s Day Presents",
    date: "Wed, Apr 28 · 5:30 PM",
    location: "Radius Gallery · Santa Cruz, CA",
    artwork: "🌷",
    background: "#F8E4D9",
    category: "Art",
    month: "JUNE",
    time: "5:30PM - 8:00PM",
    attendees: 20,
  },
  {
    id: "2",
    title: "A Virtual Evening of Smooth Jazz",
    date: "Sat, May 1 · 2:00 PM",
    location: "Lot 13 · Oakland, CA",
    artwork: "🎸",
    background: "#31206E",
    category: "Music",
    month: "JUNE",
    time: "2:00PM - 5:00PM",
    attendees: 15,
  },
  {
    id: "3",
    title: "Women’s Leadership Conference 2021",
    date: "Sat, Apr 24 · 1:30 PM",
    location: "53 Bush St · San Francisco, CA",
    artwork: "🎤",
    background: "#E9DDFE",
    category: "Sports",
    month: "JUNE",
    time: "1:30PM - 5:00PM",
    attendees: 35,
  },
  {
    id: "4",
    title: "International Kids Safe Parents Night Out",
    date: "Fri, Apr 23 · 6:00 PM",
    location: "San Francisco, CA",
    artwork: "🧒🏻",
    background: "#CDE0FF",
    category: "Food",
    month: "JUNE",
    time: "6:00PM - 9:00PM",
    attendees: 28,
  },
  {
    id: "5",
    title: "Collectivity Plays the Music of Jimi",
    date: "Mon, Jun 21 · 10:00 PM",
    location: "Longboard Margarita Bar",
    artwork: "👟",
    background: "#D0E9FF",
    category: "Music",
    month: "JUNE",
    time: "10:00PM - 11:30PM",
    attendees: 18,
  },
  {
    id: "6",
    title: "International Gala Music Festival",
    date: "Sun, Apr 25 · 10:15 AM",
    location: "36 Guild Street London, UK",
    artwork: "🎉",
    background: "#DDF5E7",
    category: "Music",
    month: "JUNE",
    time: "10:15AM - 4:00PM",
    attendees: 40,
  },
];

export default function EventsListScreen({
  onBack,
  onOpenSearch,
  onOpenEventDetails,
  onOpenEmptyEvents,
}) {
  const [activeTab, setActiveTab] = useState("UPCOMING");

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    if (tab === "PAST EVENTS") {
      onOpenEmptyEvents?.();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Text style={styles.heading}>Events</Text>

        <Pressable onPress={onOpenSearch} style={styles.headerAction}>
          <Text style={styles.searchIcon}>⌕</Text>
        </Pressable>

        <Pressable
          onPress={() =>
            setActiveTab((previous) =>
              previous === "UPCOMING" ? "PAST EVENTS" : "UPCOMING"
            )
          }
          style={styles.headerAction}
        >
          <Text style={styles.moreIcon}>⋮</Text>
        </Pressable>
      </View>

      {/* Tabs */}
      <View style={styles.segmentContainer}>
        {["UPCOMING", "PAST EVENTS"].map((tab) => (
          <Pressable
            key={tab}
            onPress={() => handleTabChange(tab)}
            style={[styles.segment, activeTab === tab && styles.segmentActive]}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === tab && styles.segmentTextActive,
              ]}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Danh sách */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {EVENTS.map((event) => (
          <Pressable
            key={event.id}
            onPress={() => onOpenEventDetails?.(event)}
            style={({ pressed }) => [
              styles.eventCard,
              pressed && styles.eventCardPressed,
            ]}
          >
            <View
              style={[styles.eventImage, { backgroundColor: event.background }]}
            >
              <Text style={styles.eventEmoji}>{event.artwork}</Text>
            </View>

            <View style={styles.eventInfo}>
              <Text style={styles.eventDate}>{event.date}</Text>

              <Text style={styles.eventTitle} numberOfLines={2}>
                {event.title}
              </Text>

              <View style={styles.locationRow}>
                <Text style={styles.locationPin}>●</Text>

                <Text style={styles.locationText} numberOfLines={1}>
                  {event.location}
                </Text>
              </View>
            </View>

            <Text style={styles.rowChevron}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
