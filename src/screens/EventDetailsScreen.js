import { useState } from "react";

import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

import { styles } from "../styles/EventDetailsScreen.styles";

export default function EventDetailsScreen({
  event,
  onBack,
  onOpenOrganizerProfile,
  onOpenInviteFriends,
  onOpenShare,
}) {
  const [following, setFollowing] = useState(false);
  const [saved, setSaved] = useState(false);

  const selectedEvent = event || {
    id: "1",
    title: "International Band Music Concert",
    date: "10",
    month: "JUNE",
    time: "4:00PM - 9:00PM",
    location: "36 Guild Street London, UK",
    artwork: "🎸",
    background: "#F8E4D9",
    accent: "#E58C8A",
    attendees: 20,
  };

  // Mở chức năng mời bạn bè
  const handleInviteFriends = () => {
    if (onOpenInviteFriends) {
      onOpenInviteFriends(selectedEvent);
    } else {
      Alert.alert(
        "Invite Friend",
        "Chưa kết nối màn hình Invite Friend trong App.js."
      );
    }
  };

  // Mở giao diện chia sẻ
  const handleShare = () => {
    if (onOpenShare) {
      onOpenShare(selectedEvent);
    } else {
      Alert.alert("Share", "Chưa kết nối màn hình Share trong App.js.");
    }
  };

  // Lưu sự kiện
  const handleToggleSave = () => {
    setSaved((previous) => !previous);
  };

  // Theo dõi người tổ chức
  const handleFollow = () => {
    setFollowing((previous) => !previous);
  };

  // Mua vé
  const handleBuyTicket = () => {
    Alert.alert(
      "Buy Ticket",
      `Bạn đang chọn vé cho "${selectedEvent.title}".\n\nChức năng thanh toán sẽ được tích hợp sau.`,
      [{ text: "Đóng" }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Ảnh bìa sự kiện */}
        <View style={styles.hero}>
          <View style={styles.heroGlow} />

          <Text style={styles.heroArtwork}>🎤 🎸 🎶</Text>

          <Text style={styles.heroCrowd}>🙌 🕺 🙌 🧍 🙌</Text>

          {/* Thanh công cụ trên ảnh */}
          <View style={styles.heroToolbar}>
            <Pressable
              onPress={onBack}
              style={styles.backButton}
              accessibilityRole="button"
              accessibilityLabel="Quay lại"
            >
              <Text style={styles.backIcon}>‹</Text>
            </Pressable>

            <Text style={styles.heroTitle} numberOfLines={1}>
              Event Details
            </Text>

            {/* Nút Share */}
            <Pressable
              onPress={handleShare}
              style={{
                width: 36,
                height: 39,
                borderRadius: 12,
                backgroundColor: "rgba(255,255,255,0.24)",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 7,
              }}
              accessibilityRole="button"
              accessibilityLabel="Chia sẻ sự kiện"
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 22,
                }}
              >
                ↗
              </Text>
            </Pressable>

            {/* Nút Bookmark */}
            <Pressable
              onPress={handleToggleSave}
              style={styles.saveButton}
              accessibilityRole="button"
              accessibilityLabel={saved ? "Bỏ lưu sự kiện" : "Lưu sự kiện"}
            >
              <Text style={styles.saveIcon}>{saved ? "♥" : "▮"}</Text>
            </Pressable>
          </View>
        </View>

        {/* Thanh người tham gia và nút Invite */}
        <View style={styles.attendeeBar}>
          <View style={styles.avatarStack}>
            <Text style={styles.attendeeAvatar}>👩🏻</Text>
            <Text style={styles.attendeeAvatar}>👨🏽</Text>
            <Text style={styles.attendeeAvatar}>👩🏼</Text>
          </View>

          <Text style={styles.goingText}>
            +{selectedEvent.attendees || 20} Going
          </Text>

          {/* Bấm Invite để mở Invite Friend */}
          <Pressable
            onPress={handleInviteFriends}
            style={styles.inviteButton}
            accessibilityRole="button"
            accessibilityLabel="Mời bạn bè tham gia sự kiện"
          >
            <Text style={styles.inviteText}>Invite</Text>
          </Pressable>
        </View>

        {/* Nội dung chi tiết */}
        <View style={styles.content}>
          <Text style={styles.eventTitle}>{selectedEvent.title}</Text>

          {/* Ngày giờ */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Text style={styles.infoIcon}>▦</Text>
            </View>

            <View style={styles.infoTextBlock}>
              <Text style={styles.infoTitle}>
                {selectedEvent.date} {selectedEvent.month}
              </Text>

              <Text style={styles.infoDescription}>{selectedEvent.time}</Text>
            </View>
          </View>

          {/* Địa điểm */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Text style={styles.infoIcon}>●</Text>
            </View>

            <View style={styles.infoTextBlock}>
              <Text style={styles.infoTitle}>Gala Convention Center</Text>

              <Text style={styles.infoDescription}>
                {selectedEvent.location}
              </Text>
            </View>
          </View>

          {/* Người tổ chức */}
          <View style={styles.organizerRow}>
            {/* Bấm avatar hoặc tên để mở hồ sơ */}
            <Pressable
              onPress={onOpenOrganizerProfile}
              style={{
                flexDirection: "row",
                alignItems: "center",
                flex: 1,
              }}
              accessibilityRole="button"
              accessibilityLabel="Xem hồ sơ người tổ chức"
            >
              <View style={styles.organizerAvatar}>
                <Text style={styles.organizerEmoji}>👨🏻‍💻</Text>
              </View>

              <View style={styles.organizerInfo}>
                <Text style={styles.organizerName}>Ashfak Sayem</Text>

                <Text style={styles.organizerRole}>
                  Organizer · View Profile
                </Text>
              </View>
            </Pressable>

            {/* Nút Follow độc lập */}
            <Pressable
              onPress={handleFollow}
              style={[styles.followButton, following && styles.followingButton]}
              accessibilityRole="button"
            >
              <Text style={styles.followText}>
                {following ? "Following" : "Follow"}
              </Text>
            </Pressable>
          </View>

          {/* Mô tả sự kiện */}
          <Text style={styles.aboutTitle}>About Event</Text>

          <Text style={styles.aboutDescription}>
            Enjoy your favorite events with friends and family and have a great
            time. Discover exciting activities, meet new people and create
            unforgettable memories.
          </Text>
        </View>
      </ScrollView>

      {/* Nút mua vé cố định phía dưới */}
      <View style={styles.bottomBar}>
        <Pressable
          onPress={handleBuyTicket}
          style={({ pressed }) => [
            styles.buyButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Mua vé 120 đô la"
        >
          <Text style={styles.buyButtonText}>BUY TICKET $120</Text>

          <View style={styles.buyArrowCircle}>
            <Text style={styles.buyArrow}>›</Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
