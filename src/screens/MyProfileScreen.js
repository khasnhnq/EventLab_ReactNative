import { useState } from "react";

import {
  Alert,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { styles } from "../styles/MyProfileScreen.styles";

const ALL_INTERESTS = [
  "Games Online",
  "Concert",
  "Music",
  "Art",
  "Movie",
  "Others",
];

export default function MyProfileScreen({ onBack, onViewOrganizerProfile }) {
  const [name, setName] = useState("Ashfak Sayem");
  const [about, setAbout] = useState(
    "Enjoy your favorite dish and have a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase."
  );

  const [interests, setInterests] = useState([
    "Games Online",
    "Concert",
    "Music",
    "Art",
    "Movie",
    "Others",
  ]);

  const [expanded, setExpanded] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editMode, setEditMode] = useState("profile");

  const [draftName, setDraftName] = useState(name);
  const [draftAbout, setDraftAbout] = useState(about);
  const [draftInterests, setDraftInterests] = useState(interests);

  const openProfileEditor = () => {
    setDraftName(name);
    setDraftAbout(about);
    setEditMode("profile");
    setModalVisible(true);
  };

  const openInterestEditor = () => {
    setDraftInterests(interests);
    setEditMode("interests");
    setModalVisible(true);
  };

  const saveChanges = () => {
    if (editMode === "profile") {
      if (!draftName.trim()) {
        Alert.alert("Thông báo", "Tên không được để trống.");
        return;
      }

      setName(draftName.trim());
      setAbout(draftAbout.trim());
    } else {
      setInterests(draftInterests);
    }

    setModalVisible(false);
  };

  const toggleInterest = (interest) => {
    setDraftInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest]
    );
  };

  const displayedAbout = expanded
    ? about
    : `${about.slice(0, 145)}${about.length > 145 ? "..." : ""}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Quay lại"
        >
          <Text style={styles.backArrow}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View style={styles.profileTop}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>👨🏻‍💻</Text>
          </View>

          <Text style={styles.name}>{name}</Text>

          {/* Người theo dõi */}
          <View style={styles.statsRow}>
            <Pressable
              onPress={() =>
                Alert.alert(
                  "Following",
                  "Danh sách người bạn đang theo dõi sẽ được bổ sung sau."
                )
              }
              style={styles.statItem}
            >
              <Text style={styles.statNumber}>350</Text>
              <Text style={styles.statLabel}>Following</Text>
            </Pressable>

            <View style={styles.statDivider} />

            <Pressable
              onPress={() =>
                Alert.alert(
                  "Followers",
                  "Danh sách người theo dõi bạn sẽ được bổ sung sau."
                )
              }
              style={styles.statItem}
            >
              <Text style={styles.statNumber}>346</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </Pressable>
          </View>

          <Pressable onPress={openProfileEditor} style={styles.editButton}>
            <Text style={styles.editIcon}>↗</Text>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* About */}
        <View style={styles.aboutSection}>
          <Text style={styles.sectionTitle}>About Me</Text>

          <Text style={styles.aboutText}>{displayedAbout}</Text>

          {about.length > 145 && (
            <Pressable onPress={() => setExpanded((previous) => !previous)}>
              <Text style={styles.readMore}>
                {expanded ? "Show Less ⌃" : "Read More ⌄"}
              </Text>
            </Pressable>
          )}
        </View>

        {/* Interest */}
        <View style={styles.interestSection}>
          <View style={styles.interestHeader}>
            <Text style={styles.sectionTitle}>Interest</Text>

            <Pressable onPress={openInterestEditor} style={styles.changeButton}>
              <Text style={styles.changeIcon}>↗</Text>
              <Text style={styles.changeText}>CHANGE</Text>
            </Pressable>
          </View>

          <View style={styles.interestList}>
            {interests.map((interest) => {
              const colorMap = {
                "Games Online": "#7670E9",
                Concert: "#D95F52",
                Music: "#E9946B",
                Art: "#7962E8",
                Movie: "#6BCFA0",
                Others: "#67C7E8",
              };

              return (
                <View
                  key={interest}
                  style={[
                    styles.interestChip,
                    {
                      backgroundColor: colorMap[interest] || "#8A87DF",
                    },
                  ]}
                >
                  <Text style={styles.interestText}>{interest}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Demo link mở Organizer Profile */}
        <Pressable
          onPress={onViewOrganizerProfile}
          style={styles.organizerDemoButton}
        >
          <Text style={styles.organizerDemoText}>View Organizer Profile →</Text>
        </Pressable>
      </ScrollView>

      {/* Modal chỉnh sửa */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {editMode === "profile" ? "Edit Profile" : "Change Interests"}
            </Text>

            {editMode === "profile" ? (
              <>
                <Text style={styles.fieldLabel}>Full name</Text>

                <TextInput
                  value={draftName}
                  onChangeText={setDraftName}
                  style={styles.modalInput}
                  placeholder="Full name"
                />

                <Text style={styles.fieldLabel}>About Me</Text>

                <TextInput
                  value={draftAbout}
                  onChangeText={setDraftAbout}
                  style={[styles.modalInput, styles.aboutInput]}
                  placeholder="Write something about yourself"
                  multiline
                  textAlignVertical="top"
                />
              </>
            ) : (
              <View style={styles.modalInterestList}>
                {ALL_INTERESTS.map((interest) => {
                  const selected = draftInterests.includes(interest);

                  return (
                    <Pressable
                      key={interest}
                      onPress={() => toggleInterest(interest)}
                      style={[
                        styles.modalInterest,
                        selected && styles.modalInterestSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.modalInterestText,
                          selected && styles.modalInterestTextSelected,
                        ]}
                      >
                        {selected ? "✓  " : "+  "}
                        {interest}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}

            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setModalVisible(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>CANCEL</Text>
              </Pressable>

              <Pressable onPress={saveChanges} style={styles.saveButton}>
                <Text style={styles.saveText}>SAVE</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
