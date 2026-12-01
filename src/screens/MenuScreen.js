import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

import { styles } from "../styles/MenuScreen.styles";

const MENU_ITEMS = [
  { icon: "♙", label: "My Profile" },
  { icon: "☏", label: "Message" },
  { icon: "▦", label: "Calendar" },
  { icon: "♡", label: "Bookmark" },
  { icon: "✉", label: "Contact Us" },
  { icon: "⚙", label: "Settings" },
  { icon: "?", label: "Helps & FAQs" },
];

export default function MenuScreen({
  onBack,
  onNavigateHome,
  onNavigateSection,
  onSignOut,
}) {
  const handleMenuPress = (label) => {
    if (label === "My Profile") {
      onNavigateSection("Profile");
      return;
    }

    if (label === "Calendar") {
      onNavigateSection("Events");
      return;
    }

    if (label === "Bookmark") {
      onNavigateSection("Bookmark");
      return;
    }

    onNavigateSection(label);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Menu</Text>

        <Pressable
          onPress={onBack}
          style={styles.closeButton}
          accessibilityRole="button"
        >
          <Text style={styles.closeText}>×</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Thông tin người dùng */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>👨🏻</Text>
          </View>

          <Text style={styles.userName}>Ashfak Sayem</Text>

          <Text style={styles.userEmail}>Welcome to EventHub</Text>
        </View>

        {/* Danh sách menu */}
        <View style={styles.menuList}>
          {MENU_ITEMS.map((item) => (
            <Pressable
              key={item.label}
              onPress={() => handleMenuPress(item.label)}
              style={({ pressed }) => [
                styles.menuItem,
                pressed && styles.menuItemPressed,
              ]}
            >
              <View style={styles.menuIconBox}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
              </View>

              <Text style={styles.menuLabel}>{item.label}</Text>

              <Text style={styles.menuChevron}>›</Text>
            </Pressable>
          ))}

          <Pressable onPress={onNavigateHome} style={styles.menuItem}>
            <View style={styles.menuIconBox}>
              <Text style={styles.menuIcon}>⌂</Text>
            </View>

            <Text style={styles.menuLabel}>Explore Events</Text>

            <Text style={styles.menuChevron}>›</Text>
          </Pressable>

          <Pressable onPress={onSignOut} style={styles.menuItem}>
            <View style={styles.menuIconBox}>
              <Text style={styles.menuIcon}>⇥</Text>
            </View>

            <Text style={styles.menuLabel}>Sign Out</Text>

            <Text style={styles.menuChevron}>›</Text>
          </Pressable>
        </View>

        {/* Nâng cấp tài khoản */}
        <Pressable
          style={styles.upgradeButton}
          onPress={() => onNavigateSection("Upgrade Pro")}
        >
          <Text style={styles.crownIcon}>♛</Text>
          <Text style={styles.upgradeText}>Upgrade Pro</Text>
        </Pressable>

        <Text style={styles.versionText}>EventHub · Version 1.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
