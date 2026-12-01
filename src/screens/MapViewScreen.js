import { useEffect, useRef, useState } from "react";

import MapView, { Marker, Polyline } from "react-native-maps";
import * as Location from "expo-location";

import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  View,
  Keyboard,
  Linking,
  ActivityIndicator,
} from "react-native";

import { styles } from "../styles/MapViewScreen.styles";

const DEFAULT_REGION = {
  latitude: 16.0544,
  longitude: 108.2022,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

const EVENTS = [
  {
    id: "1",
    latitude: 16.0611,
    longitude: 108.2277,
    title: "International Band Music Concert",
    category: "Music",
    date: "10",
    month: "JUNE",
    time: "4:00PM - 9:00PM",
    location: "Công viên APEC, Đà Nẵng",
    artwork: "🎸",
    background: "#F8E4D9",
    accent: "#E58C8A",
    attendees: 20,
  },
  {
    id: "2",
    latitude: 16.0472,
    longitude: 108.2497,
    title: "Art Exhibition",
    category: "Art",
    date: "12",
    month: "JUNE",
    time: "2:00PM - 6:00PM",
    location: "Ngũ Hành Sơn, Đà Nẵng",
    artwork: "🌷",
    background: "#D0E9FF",
    accent: "#6DAFEA",
    attendees: 15,
  },
  {
    id: "3",
    latitude: 16.072,
    longitude: 108.219,
    title: "Sports Festival",
    category: "Sports",
    date: "18",
    month: "JUNE",
    time: "9:00AM - 4:00PM",
    location: "Hải Châu, Đà Nẵng",
    artwork: "⚽",
    background: "#E9DDFE",
    accent: "#9B80E8",
    attendees: 35,
  },
  {
    id: "4",
    latitude: 16.0678,
    longitude: 108.246,
    title: "Food Festival Weekend",
    category: "Food",
    date: "22",
    month: "JUNE",
    time: "11:00AM - 8:00PM",
    location: "Sơn Trà, Đà Nẵng",
    artwork: "🍰",
    background: "#DDF5E7",
    accent: "#69C998",
    attendees: 28,
  },
];

const CATEGORIES = [
  { id: "Sports", icon: "◉", color: "#E87565" },
  { id: "Music", icon: "♫", color: "#625FF5" },
  { id: "Food", icon: "♨", color: "#65C99A" },
  { id: "Art", icon: "✿", color: "#68C6E9" },
];

export default function MapViewScreen({
  onBack,
  onOpenSearch,
  onOpenFilter,
  onOpenEventDetails,
}) {
  const mapRef = useRef(null);
  const busy = useRef(false);
  const regionRef = useRef(DEFAULT_REGION);

  const [position, setPosition] = useState(null);
  const [locating, setLocating] = useState(false);
  const [searching, setSearching] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchedLocation, setSearchedLocation] = useState(null);

  const [route, setRoute] = useState(null);
  const [destination, setDestination] = useState(null);
  const [routing, setRouting] = useState(false);

  // Xóa tuyến đường hiện tại
  const clearRoute = () => {
    setRoute(null);
    setDestination(null);
    setSearchedLocation(null);
  };

  // Di chuyển bản đồ đến một tọa độ
  const moveToLocation = (latitude, longitude, delta = 0.005) => {
    const nextRegion = {
      latitude,
      longitude,
      latitudeDelta: delta,
      longitudeDelta: delta,
    };

    regionRef.current = nextRegion;

    mapRef.current?.animateToRegion(nextRegion, 700);
  };

  // Cập nhật vùng bản đồ sau khi di chuyển
  const handleRegionChange = (region) => {
    regionRef.current = region;
  };

  // Phóng to
  const zoomIn = () => {
    const current = regionRef.current;

    const next = {
      ...current,
      latitudeDelta: Math.max(current.latitudeDelta * 0.5, 0.001),
      longitudeDelta: Math.max(current.longitudeDelta * 0.5, 0.001),
    };

    regionRef.current = next;
    mapRef.current?.animateToRegion(next, 250);
  };

  // Thu nhỏ
  const zoomOut = () => {
    const current = regionRef.current;

    const next = {
      ...current,
      latitudeDelta: Math.min(current.latitudeDelta * 2, 0.5),
      longitudeDelta: Math.min(current.longitudeDelta * 2, 0.5),
    };

    regionRef.current = next;
    mapRef.current?.animateToRegion(next, 250);
  };

  // Reset về Đà Nẵng
  const resetMap = () => {
    regionRef.current = DEFAULT_REGION;
    mapRef.current?.animateToRegion(DEFAULT_REGION, 500);
  };

  // Lấy vị trí hiện tại
  const getCurrentPosition = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      throw new Error("Vui lòng cấp quyền truy cập vị trí.");
    }

    const enabled = await Location.hasServicesEnabledAsync();

    if (!enabled) {
      throw new Error("Vui lòng bật GPS trên điện thoại.");
    }

    const current = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    return {
      latitude: current.coords.latitude,
      longitude: current.coords.longitude,
    };
  };

  // Định vị người dùng
  const locate = async () => {
    if (busy.current) return;

    busy.current = true;
    setLocating(true);

    try {
      const currentPosition = await getCurrentPosition();

      setPosition(currentPosition);
      clearRoute();
      setSelectedEvent(null);

      moveToLocation(currentPosition.latitude, currentPosition.longitude, 0.01);
    } catch (error) {
      Alert.alert("Lỗi định vị", error.message);
    } finally {
      setLocating(false);
      busy.current = false;
    }
  };

  // Tự định vị khi mở màn hình
  useEffect(() => {
    locate();
  }, []);

  // Lọc sự kiện theo danh mục
  const visibleEvents = EVENTS.filter((event) => {
    return category === "All" || event.category === category;
  });

  // Tính tuyến đường bằng OSRM
  const getDirections = async (target) => {
    let timer;

    setRouting(true);
    setRoute(null);
    setDestination(target);

    try {
      const origin = await getCurrentPosition();

      setPosition(origin);

      const controller = new AbortController();

      timer = setTimeout(() => {
        controller.abort();
      }, 20000);

      // OSRM yêu cầu thứ tự longitude,latitude
      const url =
        "https://router.project-osrm.org/route/v1/driving/" +
        `${origin.longitude},${origin.latitude};` +
        `${target.longitude},${target.latitude}` +
        "?overview=full&geometries=geojson";

      const response = await fetch(url, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Dịch vụ chỉ đường đang bận.");
      }

      const data = await response.json();
      const result = data.routes?.[0];

      if (data.code !== "Ok" || !result?.geometry?.coordinates?.length) {
        throw new Error("Không tìm thấy tuyến đường ô tô.");
      }

      const coordinates = result.geometry.coordinates.map(
        ([longitude, latitude]) => ({
          latitude,
          longitude,
        })
      );

      setRoute({
        coordinates,
        distance: (result.distance / 1000).toFixed(2),
        duration: Math.ceil(result.duration / 60),
      });

      mapRef.current?.fitToCoordinates(coordinates, {
        edgePadding: {
          top: 170,
          bottom: 240,
          left: 50,
          right: 50,
        },
        animated: true,
      });
    } catch (error) {
      Alert.alert(
        "Chỉ đường",
        error.name === "AbortError"
          ? "Dịch vụ phản hồi quá lâu. Hãy thử lại."
          : error.message
      );
    } finally {
      if (timer) clearTimeout(timer);
      setRouting(false);
    }
  };

  // Mở Google Maps
  const startNavigation = async () => {
    if (!destination) return;

    const url =
      "https://www.google.com/maps/dir/?api=1" +
      `&destination=${destination.latitude},${destination.longitude}` +
      "&travelmode=driving&dir_action=navigate";

    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert("Lỗi", "Không thể mở Google Maps.");
    }
  };

  // Tìm sự kiện hoặc địa chỉ
  const handleSearch = async () => {
    const query = search.trim();

    if (!query || busy.current) return;

    busy.current = true;
    Keyboard.dismiss();
    setSearching(true);

    clearRoute();
    setSelectedEvent(null);

    try {
      const normalizedQuery = query.toLowerCase();

      const event = EVENTS.find((item) => {
        return (
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.location.toLowerCase().includes(normalizedQuery)
        );
      });

      if (event) {
        setCategory(event.category);
        setSelectedEvent(event);

        await getDirections(event);
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        throw new Error("Vui lòng cấp quyền truy cập vị trí.");
      }

      let results = await Location.geocodeAsync(query);

      if (!results.length) {
        results = await Location.geocodeAsync(`${query}, Việt Nam`);
      }

      if (!results.length) {
        throw new Error(
          "Không tìm thấy địa chỉ. Hãy nhập thêm tỉnh hoặc thành phố."
        );
      }

      const { latitude, longitude } = results[0];

      const target = {
        latitude,
        longitude,
        title: query,
      };

      setSearchedLocation(target);

      moveToLocation(latitude, longitude, 0.01);

      await getDirections(target);
    } catch (error) {
      Alert.alert("Tìm kiếm", error.message);
    } finally {
      setSearching(false);
      busy.current = false;
    }
  };

  // Chọn sự kiện trên bản đồ
  const selectEvent = (event) => {
    if (busy.current) return;

    clearRoute();
    setSelectedEvent(event);

    moveToLocation(event.latitude, event.longitude, 0.012);
  };

  // Chỉ đường đến sự kiện đang chọn
  const routeToEvent = async () => {
    if (!selectedEvent || busy.current) return;

    busy.current = true;

    try {
      await getDirections(selectedEvent);
    } finally {
      busy.current = false;
    }
  };

  // Chọn danh mục
  const handleCategory = (item) => {
    if (busy.current) return;

    clearRoute();
    setSelectedEvent(null);

    setCategory((previous) => (previous === item.id ? "All" : item.id));
  };

  // Hủy chỉ đường
  const cancelNavigation = () => {
    clearRoute();
    setSelectedEvent(null);
    setSearch("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mapCanvas}>
        {/* BẢN ĐỒ THẬT */}
        <MapView
          ref={mapRef}
          style={styles.realMap}
          initialRegion={DEFAULT_REGION}
          onRegionChangeComplete={handleRegionChange}
          mapType="standard"
          showsUserLocation={!!position}
          showsMyLocationButton={false}
          showsCompass
          showsScale
          showsBuildings
          zoomEnabled
          scrollEnabled
          rotateEnabled
          toolbarEnabled={false}
          loadingEnabled
        >
          {/* MARKER SỰ KIỆN */}
          {visibleEvents.map((event) => (
            <Marker
              key={event.id}
              coordinate={{
                latitude: event.latitude,
                longitude: event.longitude,
              }}
              pinColor={event.accent}
              title={event.title}
              description={event.location}
              onPress={() => selectEvent(event)}
            />
          ))}

          {/* MARKER ĐỊA CHỈ TÌM KIẾM */}
          {searchedLocation && (
            <Marker
              coordinate={{
                latitude: searchedLocation.latitude,
                longitude: searchedLocation.longitude,
              }}
              title={searchedLocation.title}
              description="Địa chỉ tìm kiếm"
              pinColor="red"
            />
          )}

          {/* VẼ TUYẾN ĐƯỜNG */}
          {route && (
            <Polyline
              coordinates={route.coordinates}
              strokeColor="#4263EB"
              strokeWidth={6}
            />
          )}
        </MapView>

        {/* THANH TÌM KIẾM */}
        <View style={styles.topControls}>
          <View style={styles.searchBar}>
            <Pressable onPress={onBack} style={styles.backButton}>
              <Text style={styles.backArrow}>‹</Text>
            </Pressable>

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Tìm sự kiện hoặc địa chỉ..."
              placeholderTextColor="#A5A3B2"
              style={styles.searchInput}
              returnKeyType="search"
              onSubmitEditing={handleSearch}
            />

            <Pressable
              onPress={locate}
              disabled={locating || searching || routing}
              style={styles.locationButton}
            >
              {locating ? (
                <ActivityIndicator size="small" color="#625FF5" />
              ) : (
                <Text style={styles.locationIcon}>◎</Text>
              )}
            </Pressable>
          </View>

          {/* DANH MỤC */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {CATEGORIES.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => handleCategory(item)}
                style={[
                  styles.categoryChip,
                  category === item.id && {
                    backgroundColor: item.color,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryIcon,
                    {
                      color: category === item.id ? "#FFFFFF" : item.color,
                    },
                  ]}
                >
                  {item.icon}
                </Text>

                <Text
                  style={[
                    styles.categoryText,
                    category === item.id && {
                      color: "#FFFFFF",
                    },
                  ]}
                >
                  {item.id}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* NÚT ZOOM */}
        <View style={styles.zoomControls}>
          <Pressable onPress={zoomIn} style={styles.zoomButton}>
            <Text style={styles.zoomButtonText}>+</Text>
          </Pressable>

          <View style={styles.zoomDivider} />

          <Pressable onPress={zoomOut} style={styles.zoomButton}>
            <Text style={styles.zoomButtonText}>−</Text>
          </Pressable>

          <View style={styles.zoomDivider} />

          <Pressable onPress={resetMap} style={styles.zoomButton}>
            <Text style={styles.resetZoomText}>↺</Text>
          </Pressable>
        </View>

        {/* BỘ LỌC */}
        <Pressable style={styles.floatingFilter} onPress={onOpenFilter}>
          <Text style={styles.floatingFilterText}>☷</Text>
        </Pressable>

        {/* THẺ SỰ KIỆN */}
        {!destination &&
          selectedEvent &&
          visibleEvents.some((event) => event.id === selectedEvent.id) && (
            <Pressable
              style={styles.eventPreview}
              onPress={() => onOpenEventDetails?.(selectedEvent)}
            >
              <View
                style={[
                  styles.previewArtwork,
                  {
                    backgroundColor: selectedEvent.background,
                  },
                ]}
              >
                <Text style={styles.previewEmoji}>{selectedEvent.artwork}</Text>
              </View>

              <View style={styles.previewInfo}>
                <Text style={styles.previewDate}>
                  {selectedEvent.date} {selectedEvent.month} ·{" "}
                  {selectedEvent.time}
                </Text>

                <Text style={styles.previewTitle} numberOfLines={2}>
                  {selectedEvent.title}
                </Text>

                <Text style={styles.previewLocation} numberOfLines={1}>
                  ● {selectedEvent.location}
                </Text>
              </View>

              <Text style={styles.previewBookmark}>▮</Text>
            </Pressable>
          )}

        {/* NÚT TÌM KIẾM */}
        <Pressable
          style={styles.openSearchButton}
          onPress={() => {
            if (search.trim()) {
              handleSearch();
            } else {
              onOpenSearch?.(search);
            }
          }}
          disabled={searching || locating || routing}
        >
          <Text style={styles.openSearchText}>{searching ? "…" : "⌕"}</Text>
        </Pressable>

        {/* NÚT CHỈ ĐƯỜNG */}
        {!destination && selectedEvent && (
          <Pressable
            onPress={routeToEvent}
            disabled={routing || locating}
            style={styles.routeButton}
          >
            <Text style={styles.routeButtonText}>Chỉ đường đến sự kiện</Text>
          </Pressable>
        )}

        {/* BẢNG THÔNG TIN TUYẾN ĐƯỜNG */}
        {destination && (
          <View style={styles.routePanel}>
            <Text style={styles.routeTitle} numberOfLines={2}>
              {destination.title || destination.location}
            </Text>

            {routing ? (
              <View style={styles.routeLoading}>
                <ActivityIndicator color="#625FF5" />
                <Text style={styles.routeHint}>Đang tìm tuyến đường...</Text>
              </View>
            ) : route ? (
              <Text style={styles.routeDistance}>
                {route.distance} km · {route.duration} phút
              </Text>
            ) : (
              <Text style={styles.routeHint}>Chưa tìm được tuyến đường.</Text>
            )}

            <Text style={styles.routeDescription}>
              Ô tô · Thời gian ước tính, không tính giao thông trực tiếp
            </Text>

            <View style={styles.routeActions}>
              <Pressable
                disabled={routing}
                onPress={startNavigation}
                style={styles.startNavigationButton}
              >
                <Text style={styles.startNavigationText}>Mở Google Maps</Text>
              </Pressable>

              <Pressable
                disabled={routing}
                onPress={cancelNavigation}
                style={styles.cancelRouteButton}
              >
                <Text style={styles.cancelRouteText}>Hủy</Text>
              </Pressable>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
