import { Alert, Modal, Pressable, Share, Text, View } from "react-native";

import { styles } from "../styles/ShareScreen.styles";

const SHARE_OPTIONS = [
  {
    id: "copy",
    label: "Copy Link",
    icon: "▣",
    background: "#EAE9ED",
    foreground: "#92919D",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: "◔",
    background: "#64C65B",
    foreground: "#FFFFFF",
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: "f",
    background: "#4786ED",
    foreground: "#FFFFFF",
  },
  {
    id: "messenger",
    label: "Messenger",
    icon: "ϟ",
    background: "#8B50EF",
    foreground: "#FFFFFF",
  },
  {
    id: "twitter",
    label: "Twitter",
    icon: "♥",
    background: "#51A7F5",
    foreground: "#FFFFFF",
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: "◎",
    background: "#D94AA0",
    foreground: "#FFFFFF",
  },
  {
    id: "skype",
    label: "Skype",
    icon: "S",
    background: "#399DDD",
    foreground: "#FFFFFF",
  },
  {
    id: "message",
    label: "Message",
    icon: "●",
    background: "#60CD69",
    foreground: "#FFFFFF",
  },
];

export default function ShareScreen({ visible = true, event, onClose }) {
  const eventTitle = event?.title || "EventHub event";
  const eventId = event?.id || "1";

  // Liên kết mẫu để dùng khi phát triển giao diện.
  const eventUrl = `https://eventhub.example/events/${eventId}`;

  const handleShare = async (option) => {
    const message = `${eventTitle}\n${eventUrl}`;

    try {
      if (option.id === "copy") {
        await Share.share({
          title: "Share event link",
          message: eventUrl,
        });

        return;
      }

      await Share.share({
        title: eventTitle,
        message,
      });
    } catch {
      Alert.alert("Share", "Không thể mở hộp thoại chia sẻ trên thiết bị này.");
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityLabel="Đóng Share"
        />

        <View style={styles.sheet}>
          <View style={styles.handle} />

          <Text style={styles.title}>Share with friends</Text>

          <View style={styles.grid}>
            {SHARE_OPTIONS.map((option) => (
              <Pressable
                key={option.id}
                onPress={() => handleShare(option)}
                style={styles.shareItem}
              >
                <View
                  style={[
                    styles.shareIconBox,
                    { backgroundColor: option.background },
                  ]}
                >
                  <Text
                    style={[styles.shareIcon, { color: option.foreground }]}
                  >
                    {option.icon}
                  </Text>
                </View>

                <Text style={styles.shareLabel}>{option.label}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && styles.cancelButtonPressed,
            ]}
          >
            <Text style={styles.cancelText}>CANCEL</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
