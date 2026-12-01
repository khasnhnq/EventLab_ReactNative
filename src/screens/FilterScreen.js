import { useState } from "react";

import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { styles } from "../styles/FilterScreen.styles";

const CATEGORIES = [
  { id: "Sports", icon: "◉", color: "#625FF5" },
  { id: "Music", icon: "♫", color: "#E5A66E" },
  { id: "Art", icon: "✿", color: "#625FF5" },
  { id: "Food", icon: "♨", color: "#A4A2A8" },
  { id: "More", icon: "⋯", color: "#A4A2A8" },
];

const DEFAULT_FILTERS = {
  categories: [],
  date: "Tomorrow",
  location: "New York, USA",
  minPrice: 20,
  maxPrice: 120,
};

export default function FilterScreen({ onBack, onApply }) {
  const [categories, setCategories] = useState(DEFAULT_FILTERS.categories);

  const [date, setDate] = useState(DEFAULT_FILTERS.date);

  const [location, setLocation] = useState(DEFAULT_FILTERS.location);

  const [minPrice, setMinPrice] = useState(20);
  const [maxPrice, setMaxPrice] = useState(120);

  const toggleCategory = (category) => {
    if (category === "More") {
      Alert.alert(
        "More categories",
        "Bạn có thể bổ sung danh mục khác trong phần cấu hình sau."
      );
      return;
    }

    setCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    );
  };

  const resetFilters = () => {
    setCategories([]);
    setDate("Tomorrow");
    setLocation("New York, USA");
    setMinPrice(20);
    setMaxPrice(120);
  };

  const handleApply = () => {
    onApply?.({
      categories,
      date,
      location: location.trim(),
      minPrice,
      maxPrice,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.sheet}>
        {/* Thanh kéo và tiêu đề */}
        <View style={styles.handle} />

        <View style={styles.titleRow}>
          <Text style={styles.title}>Filter</Text>

          <Pressable onPress={onBack} style={styles.closeButton}>
            <Text style={styles.closeText}>×</Text>
          </Pressable>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Chọn thể loại */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {CATEGORIES.map((category) => {
              const selected = categories.includes(category.id);

              return (
                <Pressable
                  key={category.id}
                  onPress={() => toggleCategory(category.id)}
                  style={styles.categoryItem}
                >
                  <View
                    style={[
                      styles.categoryCircle,
                      {
                        backgroundColor: selected ? category.color : "#FFFFFF",
                      },
                      !selected && styles.categoryCircleInactive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryIcon,
                        {
                          color: selected ? "#FFFFFF" : category.color,
                        },
                      ]}
                    >
                      {category.icon}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.categoryLabel,
                      selected && styles.categoryLabelActive,
                    ]}
                  >
                    {category.id}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Thời gian */}
          <Text style={styles.sectionLabel}>Time & Date</Text>

          <View style={styles.dateRow}>
            {["Today", "Tomorrow", "This week"].map((item) => (
              <Pressable
                key={item}
                onPress={() => setDate(item)}
                style={[
                  styles.dateButton,
                  date === item && styles.dateButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.dateButtonText,
                    date === item && styles.dateButtonTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            style={styles.calendarButton}
            onPress={() =>
              Alert.alert(
                "Choose from calendar",
                "Bộ chọn ngày đầy đủ sẽ được tích hợp ở bước sau."
              )
            }
          >
            <Text style={styles.calendarIcon}>▦</Text>
            <Text style={styles.calendarText}>Choose from calendar</Text>
            <Text style={styles.calendarArrow}>›</Text>
          </Pressable>

          {/* Địa điểm */}
          <Text style={styles.sectionLabel}>Location</Text>

          <View style={styles.locationBox}>
            <Text style={styles.locationIcon}>◎</Text>

            <TextInput
              value={location}
              onChangeText={setLocation}
              placeholder="Enter a location"
              placeholderTextColor="#AAA8B7"
              style={styles.locationInput}
              returnKeyType="done"
            />

            <Pressable
              onPress={() =>
                Alert.alert(
                  "Location",
                  "Bạn có thể nhập địa điểm trực tiếp vào ô này."
                )
              }
            >
              <Text style={styles.locationArrow}>›</Text>
            </Pressable>
          </View>

          {/* Khoảng giá */}
          <View style={styles.priceHeading}>
            <Text style={styles.sectionLabel}>Select price range</Text>

            <Text style={styles.priceValue}>
              ${minPrice}–${maxPrice}
            </Text>
          </View>

          <View style={styles.pricePanel}>
            <View style={styles.priceLabels}>
              <Text style={styles.priceSmall}>Minimum</Text>
              <Text style={styles.priceSmall}>Maximum</Text>
            </View>

            <View style={styles.priceAdjustRow}>
              <View style={styles.priceControl}>
                <Pressable
                  style={styles.priceAdjustButton}
                  onPress={() =>
                    setMinPrice((previous) =>
                      Math.max(0, Math.min(previous - 10, maxPrice - 10))
                    )
                  }
                >
                  <Text style={styles.priceAdjustText}>−</Text>
                </Pressable>

                <Text style={styles.priceNumber}>${minPrice}</Text>

                <Pressable
                  style={styles.priceAdjustButton}
                  onPress={() =>
                    setMinPrice((previous) =>
                      Math.min(previous + 10, maxPrice - 10)
                    )
                  }
                >
                  <Text style={styles.priceAdjustText}>+</Text>
                </Pressable>
              </View>

              <View style={styles.priceControl}>
                <Pressable
                  style={styles.priceAdjustButton}
                  onPress={() =>
                    setMaxPrice((previous) =>
                      Math.max(minPrice + 10, previous - 10)
                    )
                  }
                >
                  <Text style={styles.priceAdjustText}>−</Text>
                </Pressable>

                <Text style={styles.priceNumber}>${maxPrice}</Text>

                <Pressable
                  style={styles.priceAdjustButton}
                  onPress={() => setMaxPrice((previous) => previous + 10)}
                >
                  <Text style={styles.priceAdjustText}>+</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.priceTrack}>
              <View style={styles.priceTrackActive} />
              <View style={styles.priceHandleLeft}>
                <Text style={styles.priceHandleArrow}>‹</Text>
              </View>
              <View style={styles.priceHandleRight}>
                <Text style={styles.priceHandleArrow}>›</Text>
              </View>
            </View>
          </View>

          <View style={styles.bottomSpace} />
        </ScrollView>

        {/* Nút Reset và Apply */}
        <View style={styles.footer}>
          <Pressable onPress={resetFilters} style={styles.resetButton}>
            <Text style={styles.resetButtonText}>RESET</Text>
          </Pressable>

          <Pressable
            onPress={handleApply}
            style={({ pressed }) => [
              styles.applyButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.applyButtonText}>APPLY</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
