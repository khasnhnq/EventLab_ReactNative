import { useEffect, useState } from "react";

import {
  BackHandler,
  Pressable,
  SafeAreaView,
  StatusBar,
  Text,
  View,
} from "react-native";

// Các màn hình tài khoản
import SignInScreen from "./src/screens/SignInScreen";
import SignUpScreen from "./src/screens/SignUpScreen";
import ResetPasswordScreen from "./src/screens/ResetPasswordScreen";
import VerificationScreen from "./src/screens/VerificationScreen";

// Các màn hình sự kiện
import HomeScreen from "./src/screens/HomeScreen";
import MapViewScreen from "./src/screens/MapViewScreen";
import SearchScreen from "./src/screens/SearchScreen";
import EmptyEventsScreen from "./src/screens/EmptyEventsScreen";
import EventsListScreen from "./src/screens/EventsListScreen";
import FilterScreen from "./src/screens/FilterScreen";
import EventDetailsScreen from "./src/screens/EventDetailsScreen";

// Hồ sơ và menu
import MenuScreen from "./src/screens/MenuScreen";
import MyProfileScreen from "./src/screens/MyProfileScreen";
import OrganizerProfileScreen from "./src/screens/OrganizerProfileScreen";

// Notification, Invite Friend và Share
import NotificationsScreen from "./src/screens/NotificationsScreen";
import EmptyNotificationsScreen from "./src/screens/EmptyNotificationsScreen";
import InviteFriendScreen from "./src/screens/InviteFriendScreen";
import ShareScreen from "./src/screens/ShareScreen";

// Màn hình tạm cho các chức năng chưa hoàn thiện
function PlaceholderScreen({ title, onBack, onHome }) {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        padding: 24,
      }}
    >
      <Pressable onPress={onBack} style={{ paddingVertical: 12 }}>
        <Text style={{ fontSize: 18, color: "#625FF5" }}>‹ Back</Text>
      </Pressable>

      <View style={{ flex: 1, justifyContent: "center" }}>
        <Text
          style={{
            fontSize: 27,
            color: "#29263E",
            fontWeight: "700",
          }}
        >
          {title}
        </Text>

        <Text
          style={{
            marginTop: 10,
            color: "#858398",
          }}
        >
          Màn hình {title} sẽ được phát triển tiếp theo.
        </Text>

        <Pressable
          onPress={onHome}
          style={{
            backgroundColor: "#625AF5",
            padding: 15,
            borderRadius: 12,
            marginTop: 25,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
            Về trang chủ
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  // Trang đầu tiên khi mở ứng dụng
  const [stack, setStack] = useState([
    {
      name: "signin",
      params: {},
    },
  ]);

  const currentRoute = stack[stack.length - 1];

  // Invite Friend và Share hiển thị dạng bottom sheet
  // trên màn hình hiện tại, thay vì thay thế màn hình đó.
  const isOverlayRoute = ["inviteFriends", "share"].includes(currentRoute.name);

  const pageRoute = isOverlayRoute ? stack[stack.length - 2] : currentRoute;

  // Mở trang mới
  const navigate = (name, params = {}) => {
    setStack((previous) => [...previous, { name, params }]);
  };

  // Quay lại trang trước
  const goBack = () => {
    setStack((previous) => {
      if (previous.length <= 1) {
        return previous;
      }

      return previous.slice(0, -1);
    });
  };

  // Quay về một trang và xóa lịch sử trước đó
  const resetTo = (name, params = {}) => {
    setStack([{ name, params }]);
  };

  // Nút Back vật lý của Android
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (stack.length > 1) {
          goBack();
          return true;
        }

        return false;
      }
    );

    return () => subscription.remove();
  }, [stack]);

  // Thanh điều hướng dưới Home
  const navigateTab = (tab) => {
    if (tab === "Explore") {
      resetTo("home");
    } else if (tab === "Map") {
      navigate("map");
    } else if (tab === "Events") {
      navigate("events");
    } else if (tab === "Profile") {
      navigate("myProfile");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar
        barStyle={
          ["home", "map"].includes(pageRoute.name)
            ? "light-content"
            : "dark-content"
        }
        backgroundColor={
          ["home", "map"].includes(pageRoute.name) ? "#5148E7" : "#FFFFFF"
        }
      />

      {/* SIGN IN */}
      {pageRoute.name === "signin" && (
        <SignInScreen
          onSignUp={() => navigate("signup")}
          onForgotPassword={() => navigate("resetPassword")}
          onSignInSuccess={() => resetTo("home")}
        />
      )}

      {/* SIGN UP */}
      {pageRoute.name === "signup" && (
        <SignUpScreen
          onSignIn={goBack}
          onSignUpSuccess={() => resetTo("home")}
        />
      )}

      {/* RESET PASSWORD */}
      {pageRoute.name === "resetPassword" && (
        <ResetPasswordScreen
          onBack={goBack}
          onSendCode={(email) => navigate("verification", { email })}
        />
      )}

      {/* VERIFICATION */}
      {pageRoute.name === "verification" && (
        <VerificationScreen
          email={pageRoute.params.email}
          onBack={goBack}
          onComplete={() => resetTo("signin")}
        />
      )}

      {/* HOME */}
      {pageRoute.name === "home" && (
        <HomeScreen
          initialFilters={pageRoute.params.filters}
          onOpenMenu={() => navigate("menu")}
          // Mở danh sách thông báo
          onOpenNotifications={() => navigate("notifications")}
          // Mở Invite Friend ngay từ banner Home
          onOpenInviteFriends={() => navigate("inviteFriends", { event: null })}
          onOpenSearch={(query = "") => navigate("search", { query })}
          onOpenFilter={() => navigate("filter")}
          onOpenMap={() => navigate("map")}
          onOpenEvents={() => navigate("events")}
          onOpenEventDetails={(event) => navigate("details", { event })}
          onNavigateTab={navigateTab}
        />
      )}

      {/* MAP VIEW */}
      {pageRoute.name === "map" && (
        <MapViewScreen
          onBack={goBack}
          onOpenSearch={(query = "") => navigate("search", { query })}
          onOpenFilter={() => navigate("filter")}
          onOpenEventDetails={(event) => navigate("details", { event })}
        />
      )}

      {/* SEARCH */}
      {pageRoute.name === "search" && (
        <SearchScreen
          initialQuery={pageRoute.params.query || ""}
          onBack={goBack}
          onOpenFilter={() => navigate("filter")}
          onOpenEventDetails={(event) => navigate("details", { event })}
        />
      )}

      {/* EVENTS LIST */}
      {pageRoute.name === "events" && (
        <EventsListScreen
          onBack={goBack}
          onOpenSearch={() => navigate("search", { query: "" })}
          onOpenEventDetails={(event) => navigate("details", { event })}
          onOpenEmptyEvents={() => navigate("emptyEvents")}
        />
      )}

      {/* EMPTY EVENTS */}
      {pageRoute.name === "emptyEvents" && (
        <EmptyEventsScreen
          onBack={goBack}
          onExploreEvents={() => resetTo("home")}
        />
      )}

      {/* FILTER */}
      {pageRoute.name === "filter" && (
        <FilterScreen
          onBack={goBack}
          onApply={(filters) => resetTo("home", { filters })}
        />
      )}

      {/* EVENT DETAILS */}
      {pageRoute.name === "details" && (
        <EventDetailsScreen
          event={pageRoute.params.event}
          onBack={goBack}
          onOpenOrganizerProfile={() => navigate("organizerProfile")}
          // Mở Invite Friend từ nút Invite
          onOpenInviteFriends={(event) =>
            navigate("inviteFriends", {
              event: event || pageRoute.params.event,
            })
          }
          // Mở Share từ biểu tượng chia sẻ
          onOpenShare={(event) =>
            navigate("share", {
              event: event || pageRoute.params.event,
            })
          }
        />
      )}

      {/* MENU */}
      {pageRoute.name === "menu" && (
        <MenuScreen
          onBack={goBack}
          onNavigateHome={() => resetTo("home")}
          onNavigateSection={(title) => {
            if (title === "Profile" || title === "My Profile") {
              navigate("myProfile");
            } else if (title === "Notification") {
              navigate("notifications");
            } else {
              navigate("placeholder", { title });
            }
          }}
          onSignOut={() => resetTo("signin")}
        />
      )}

      {/* MY PROFILE */}
      {pageRoute.name === "myProfile" && (
        <MyProfileScreen
          onBack={goBack}
          onViewOrganizerProfile={() => navigate("organizerProfile")}
        />
      )}

      {/* ORGANIZER PROFILE */}
      {pageRoute.name === "organizerProfile" && (
        <OrganizerProfileScreen
          onBack={goBack}
          onOpenEventDetails={(event) => navigate("details", { event })}
        />
      )}

      {/* NOTIFICATION */}
      {pageRoute.name === "notifications" && (
        <NotificationsScreen
          onBack={goBack}
          onOpenEmpty={() => navigate("emptyNotifications")}
        />
      )}

      {/* EMPTY NOTIFICATION */}
      {pageRoute.name === "emptyNotifications" && (
        <EmptyNotificationsScreen onBack={goBack} />
      )}

      {/* PLACEHOLDER */}
      {pageRoute.name === "placeholder" && (
        <PlaceholderScreen
          title={pageRoute.params.title}
          onBack={goBack}
          onHome={() => resetTo("home")}
        />
      )}

      {/* BOTTOM SHEET: INVITE FRIEND */}
      {currentRoute.name === "inviteFriends" && (
        <InviteFriendScreen
          visible={true}
          event={currentRoute.params.event}
          onClose={goBack}
        />
      )}

      {/* BOTTOM SHEET: SHARE */}
      {currentRoute.name === "share" && (
        <ShareScreen
          visible={true}
          event={currentRoute.params.event}
          onClose={goBack}
        />
      )}
    </View>
  );
}
