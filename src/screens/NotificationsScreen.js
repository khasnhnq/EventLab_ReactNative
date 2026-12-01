import { useState } from "react";

import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from "react-native";

import { styles } from "../styles/NotificationsScreen.styles";

const INITIAL_NOTIFICATIONS = [
  {
    id: "1",
    name: "David Silbia",
    message: "Invite Jo Malone London’s Mother’s Day",
    time: "Just now",
    avatar: "👨🏻",
    type: "invite",
  },
  {
    id: "2",
    name: "Adnan Safi",
    message: "Started following you",
    time: "5 min ago",
    avatar: "🧔🏽",
    type: "follow",
  },
  {
    id: "3",
    name: "Joan Baker",
    message: "Invite A virtual Evening of Smooth Jazz",
    time: "20 min ago",
    avatar: "👨🏽",
    type: "invite",
  },
  {
    id: "4",
    name: "Ronald C. Kinch",
    message: "Like your events",
    time: "1 hr ago",
    avatar: "👨🏻‍💼",
    type: "like",
  },
  {
    id: "5",
    name: "Clara Tolson",
    message: "Join your Event Gala Music Festival",
    time: "9 hr ago",
    avatar: "👨🏻",
    type: "follow",
  },
  {
    id: "6",
    name: "Jennifer Fritz",
    message: "Invite you International Kids Safe Parents Night",
    time: "Tue, 5:10 pm",
    avatar: "👩🏽",
    type: "invite",
  },
  {
    id: "7",
    name: "Eric G. Prickett",
    message: "Started following you",
    time: "Wed, 3:30 pm",
    avatar: "👨🏽",
    type: "follow",
  },
];

function NotificationItem({ item, onAccept, onReject, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.notificationItem}>
      <View style={styles.avatar}>
        <Text style={styles.avatarEmoji}>{item.avatar}</Text>
      </View>

      <View style={styles.notificationBody}>
        <Text style={styles.notificationMessage}>
          <Text style={styles.personName}>{item.name} </Text>
          {item.message}
        </Text>

        {item.type === "invite" && (
          <View style={styles.actionsRow}>
            <Pressable onPress={onReject} style={styles.rejectButton}>
              <Text style={styles.rejectText}>Reject</Text>
            </Pressable>

            <Pressable onPress={onAccept} style={styles.acceptButton}>
              <Text style={styles.acceptText}>Accept</Text>
            </Pressable>
          </View>
        )}
      </View>

      <Text style={styles.notificationTime}>{item.time}</Text>
    </Pressable>
  );
}

export default function NotificationsScreen({ onBack, onOpenEmpty }) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const removeNotification = (id) => {
    setNotifications((previous) => previous.filter((item) => item.id !== id));
  };

  const handleAccept = (item) => {
    Alert.alert(
      "Invitation accepted",
      `Bạn đã chấp nhận lời mời từ ${item.name}.`,
      [
        {
          text: "OK",
          onPress: () => removeNotification(item.id),
        },
      ]
    );
  };

  const handleReject = (item) => {
    removeNotification(item.id);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Quay lại"
        >
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Notification</Text>

        <Pressable
          onPress={onOpenEmpty}
          style={styles.moreButton}
          accessibilityRole="button"
          accessibilityLabel="Xem màn hình thông báo trống"
        >
          <Text style={styles.moreIcon}>⋮</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {notifications.length > 0 ? (
          notifications.map((item) => (
            <NotificationItem
              key={item.id}
              item={item}
              onAccept={() => handleAccept(item)}
              onReject={() => handleReject(item)}
              onPress={() => {
                if (item.type !== "invite") {
                  Alert.alert(item.name, item.message);
                }
              }}
            />
          ))
        ) : (
          <View style={styles.inlineEmpty}>
            <Text style={styles.inlineEmptyTitle}>No notifications left</Text>

            <Pressable onPress={onOpenEmpty}>
              <Text style={styles.inlineEmptyLink}>
                View empty notification screen
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
