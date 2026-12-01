import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

import { styles } from "../styles/EmptyNotificationsScreen.styles";

export default function EmptyNotificationsScreen({ onBack }) {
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

        <View style={styles.headerSpacer} />

        <Text style={styles.moreIcon}>⋮</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.illustration}>
          <View style={styles.signalOne} />
          <View style={styles.signalTwo} />

          <View style={styles.ghost}>
            <Text style={styles.ghostFace}>• •</Text>
            <Text style={styles.ghostSmile}>⌣</Text>
          </View>

          <View style={styles.notificationBadge}>
            <Text style={styles.badgeText}>0</Text>
          </View>

          <View style={styles.ghostShadow} />
        </View>

        <Text style={styles.emptyTitle}>No Notifications!</Text>

        <Text style={styles.emptyDescription}>
          Lorem ipsum dolor sit amet, consectetur
          {"\n"}adipisicing elit sed do eiusmod tempor
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
