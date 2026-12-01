import { useMemo, useState } from "react";

import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { styles } from "../styles/InviteFriendScreen.styles";

const FRIENDS = [
  { id: "1", name: "Alex Lee", followers: "2k Followers", avatar: "🧔🏻" },
  { id: "2", name: "Micheal Ulasi", followers: "56 Followers", avatar: "👨🏽" },
  { id: "3", name: "Cristofer", followers: "300 Followers", avatar: "👨🏻‍🦱" },
  { id: "4", name: "David Silbia", followers: "5k Followers", avatar: "👨🏻‍💻" },
  { id: "5", name: "Ashfak Sayem", followers: "402 Followers", avatar: "👨🏽‍🎤" },
  {
    id: "6",
    name: "Rocks Velkeinjen",
    followers: "893 Followers",
    avatar: "🧔🏼",
  },
  { id: "7", name: "Roman Kutepov", followers: "225 Followers", avatar: "👨🏻" },
  {
    id: "8",
    name: "Cristofer Nolan",
    followers: "322 Followers",
    avatar: "👨🏽",
  },
  { id: "9", name: "Zenifero Bolex", followers: "2k Followers", avatar: "👨🏻‍🦱" },
];

export default function InviteFriendScreen({ visible = true, event, onClose }) {
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState(["1", "3", "5", "7"]);

  const filteredFriends = useMemo(() => {
    const query = search.trim().toLowerCase();

    return FRIENDS.filter((friend) =>
      friend.name.toLowerCase().includes(query)
    );
  }, [search]);

  const toggleFriend = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleInvite = () => {
    if (selectedIds.length === 0) {
      Alert.alert("Chưa chọn bạn bè", "Hãy chọn ít nhất một người để mời.");
      return;
    }

    Alert.alert(
      "Invite Friend",
      `Bạn đã chọn ${selectedIds.length} người để mời${
        event?.title ? ` tham gia "${event.title}"` : ""
      }.\n\nĐây là bản demo; lời mời chưa được gửi đến tài khoản thật.`,
      [
        { text: "Đóng", style: "cancel" },
        {
          text: "Hoàn tất",
          onPress: onClose,
        },
      ]
    );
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
          accessibilityLabel="Đóng Invite Friend"
        />

        <View style={styles.sheet}>
          <View style={styles.handle} />

          <Text style={styles.title}>Invite Friend</Text>

          <View style={styles.searchBox}>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search"
              placeholderTextColor="#AAA8B7"
              style={styles.searchInput}
              returnKeyType="search"
            />

            <Text style={styles.searchIcon}>⌕</Text>
          </View>

          <ScrollView
            style={styles.friendScroll}
            contentContainerStyle={styles.friendList}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {filteredFriends.map((friend) => {
              const selected = selectedIds.includes(friend.id);

              return (
                <Pressable
                  key={friend.id}
                  onPress={() => toggleFriend(friend.id)}
                  style={styles.friendRow}
                >
                  <View style={styles.avatar}>
                    <Text style={styles.avatarEmoji}>{friend.avatar}</Text>
                  </View>

                  <View style={styles.friendInfo}>
                    <Text style={styles.friendName}>{friend.name}</Text>

                    <Text style={styles.followers}>{friend.followers}</Text>
                  </View>

                  <View
                    style={[
                      styles.checkbox,
                      selected && styles.checkboxSelected,
                    ]}
                  >
                    {selected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </Pressable>
              );
            })}

            {filteredFriends.length === 0 && (
              <View style={styles.emptySearch}>
                <Text style={styles.emptySearchText}>No friends found</Text>
              </View>
            )}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              onPress={handleInvite}
              style={({ pressed }) => [
                styles.inviteButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.inviteButtonText}>INVITE</Text>

              <View style={styles.arrowCircle}>
                <Text style={styles.arrowText}>›</Text>
              </View>
            </Pressable>

            <Text style={styles.selectedCount}>
              {selectedIds.length} selected
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}
