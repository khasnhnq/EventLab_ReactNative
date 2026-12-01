import { useState } from "react";

import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

import { styles } from "../styles/EmptyEventsScreen.styles";

export default function EmptyEventsScreen({ onBack, onExploreEvents }) {
  const [activeTab, setActiveTab] = useState("UPCOMING");

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Text style={styles.heading}>Events</Text>

        <Pressable style={styles.moreButton}>
          <Text style={styles.moreIcon}>⋮</Text>
        </Pressable>
      </View>

      {/* Tabs Upcoming / Past */}
      <View style={styles.segmentContainer}>
        {["UPCOMING", "PAST EVENTS"].map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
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

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.emptyIllustration}>
          <View style={styles.calendarTop}>
            <View style={styles.calendarRingLeft} />
            <View style={styles.calendarRingRight} />
          </View>

          <View style={styles.calendarBody}>
            {Array.from({ length: 15 }, (_, index) => (
              <View
                key={index}
                style={[
                  styles.calendarDate,
                  index === 7 && styles.calendarDateSelected,
                ]}
              />
            ))}
          </View>

          <View style={styles.clockCircle}>
            <View style={styles.clockHandVertical} />
            <View style={styles.clockHandHorizontal} />
          </View>
        </View>

        <Text style={styles.emptyTitle}>
          {activeTab === "UPCOMING" ? "No Upcoming Event" : "No Past Event"}
        </Text>

        <Text style={styles.emptyDescription}>
          {activeTab === "UPCOMING"
            ? "Lorem ipsum dolor sit amet,\nconsectetur"
            : "Your past events will appear here."}
        </Text>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <Pressable
          onPress={onExploreEvents}
          style={({ pressed }) => [
            styles.exploreButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.exploreButtonText}>EXPLORE EVENTS</Text>

          <View style={styles.arrowCircle}>
            <Text style={styles.arrowText}>›</Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
