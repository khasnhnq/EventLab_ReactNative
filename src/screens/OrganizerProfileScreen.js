import { useState } from "react";

import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

import { styles } from "../styles/OrganizerProfileScreen.styles";

const ORGANIZER_EVENTS = [
  {
    id: "1",
    title: "A virtual evening of smooth jazz",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "Lot 13 · Oakland, CA",
    artwork: "🎸",
    background: "#30206E",
    category: "Music",
    month: "JUNE",
    time: "2:00PM - 5:00PM",
    attendees: 20,
  },
  {
    id: "2",
    title: "Jo malone london’s mother’s day",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "Radius Gallery, London, UK",
    artwork: "🌷",
    background: "#F8E4D9",
    category: "Art",
    month: "JUNE",
    time: "2:00PM - 6:00PM",
    attendees: 15,
  },
  {
    id: "3",
    title: "Women’s leadership conference",
    date: "1ST MAY · SAT · 2:00 PM",
    location: "53 Bush St · San Francisco, CA",
    artwork: "🎤",
    background: "#E9DDFE",
    category: "Sports",
    month: "JUNE",
    time: "1:30PM - 5:00PM",
    attendees: 35,
  },
];

const REVIEWS = [
  {
    id: "1",
    name: "Rocks Velkeinjen",
    date: "10 Feb",
    avatar: "👨🏻",
    comment:
      "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.",
  },
  {
    id: "2",
    name: "Angelina Zolly",
    date: "10 Feb",
    avatar: "👩🏻",
    comment:
      "Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.",
  },
  {
    id: "3",
    name: "Zenifero Bolex",
    date: "9 Feb",
    avatar: "👨🏽",
    comment:
      "Great events and a very friendly organizer. I had a wonderful time with my friends.",
  },
];

function ProfileHeader({ onBack }) {
  return (
    <View style={styles.topBar}>
      <Pressable
        onPress={onBack}
        style={styles.backButton}
        accessibilityRole="button"
        accessibilityLabel="Quay lại"
      >
        <Text style={styles.backArrow}>‹</Text>
      </Pressable>

      <View style={styles.topBarSpacer} />

      <Pressable
        onPress={() =>
          Alert.alert("Options", "Các tùy chọn khác sẽ được bổ sung sau.")
        }
        style={styles.moreButton}
      >
        <Text style={styles.moreIcon}>⋮</Text>
      </Pressable>
    </View>
  );
}

function OrganizerIdentity() {
  return (
    <View style={styles.identity}>
      <View style={styles.avatar}>
        <Text style={styles.avatarEmoji}>👨🏻‍💻</Text>
      </View>

      <Text style={styles.organizerName}>David Silbia</Text>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>350</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>346</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
      </View>
    </View>
  );
}

function EventListCard({ event, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.eventCard, pressed && styles.cardPressed]}
    >
      <View
        style={[styles.eventArtwork, { backgroundColor: event.background }]}
      >
        <Text style={styles.eventEmoji}>{event.artwork}</Text>
      </View>

      <View style={styles.eventInfo}>
        <Text style={styles.eventDate}>{event.date}</Text>

        <Text style={styles.eventTitle} numberOfLines={2}>
          {event.title}
        </Text>

        <Text style={styles.eventLocation} numberOfLines={1}>
          ● {event.location}
        </Text>
      </View>
    </Pressable>
  );
}

function ReviewCard({ review }) {
  return (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <View style={styles.reviewAvatar}>
          <Text style={styles.reviewAvatarEmoji}>{review.avatar}</Text>
        </View>

        <View style={styles.reviewUser}>
          <Text style={styles.reviewName}>{review.name}</Text>
          <Text style={styles.stars}>★★★★★</Text>
        </View>

        <Text style={styles.reviewDate}>{review.date}</Text>
      </View>

      <Text style={styles.reviewComment}>{review.comment}</Text>
    </View>
  );
}

export default function OrganizerProfileScreen({ onBack, onOpenEventDetails }) {
  const [activeTab, setActiveTab] = useState("ABOUT");
  const [following, setFollowing] = useState(false);
  const [expandedAbout, setExpandedAbout] = useState(false);

  const about =
    "Enjoy your favorite dish and have a lovely time with friends and family. Food from local food trucks will be available for purchase. Discover amazing events, meet new people and create wonderful memories together.";

  const displayedAbout = expandedAbout ? about : `${about.slice(0, 128)}...`;

  const handleMessage = () => {
    Alert.alert("Messages", "Chức năng nhắn tin sẽ được kết nối sau.");
  };

  const handleEventPress = (event) => {
    if (onOpenEventDetails) {
      onOpenEventDetails({
        ...event,
        accent: "#E58C8A",
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ProfileHeader onBack={onBack} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <OrganizerIdentity />

        {/* Follow và Message */}
        <View style={styles.actionRow}>
          <Pressable
            onPress={() => setFollowing((previous) => !previous)}
            style={[styles.followButton, following && styles.followingButton]}
          >
            <Text style={styles.followIcon}>{following ? "✓" : "♙+"}</Text>

            <Text
              style={[styles.followText, following && styles.followTextActive]}
            >
              {following ? "Following" : "Follow"}
            </Text>
          </Pressable>

          <Pressable onPress={handleMessage} style={styles.messageButton}>
            <Text style={styles.messageIcon}>▢</Text>
            <Text style={styles.messageText}>Messages</Text>
          </Pressable>
        </View>

        {/* Tab About / Event / Reviews */}
        <View style={styles.tabs}>
          {["ABOUT", "EVENT", "REVIEWS"].map((tab) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={styles.tab}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}
              >
                {tab}
              </Text>

              {activeTab === tab && <View style={styles.tabUnderline} />}
            </Pressable>
          ))}
        </View>

        {/* Nội dung từng tab */}
        {activeTab === "ABOUT" && (
          <View style={styles.aboutContent}>
            <Text style={styles.aboutText}>{displayedAbout}</Text>

            <Pressable
              onPress={() => setExpandedAbout((previous) => !previous)}
            >
              <Text style={styles.readMore}>
                {expandedAbout ? "Read Less ⌃" : "Read More ⌄"}
              </Text>
            </Pressable>
          </View>
        )}

        {activeTab === "EVENT" && (
          <View style={styles.eventsContent}>
            {ORGANIZER_EVENTS.map((event) => (
              <EventListCard
                key={event.id}
                event={event}
                onPress={() => handleEventPress(event)}
              />
            ))}
          </View>
        )}

        {activeTab === "REVIEWS" && (
          <View style={styles.reviewsContent}>
            {REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
