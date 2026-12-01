# EventHub Mobile

Ứng dụng **EventHub Mobile** được xây dựng bằng **React Native và Expo**, với mục tiêu cung cấp nền tảng khám phá, tìm kiếm và quản lý các sự kiện ngay trên thiết bị di động.

Dự án tập trung xây dựng giao diện người dùng theo các mẫu thiết kế tham khảo, tổ chức các màn hình thành một ứng dụng có luồng điều hướng tương đối hoàn chỉnh. Người dùng có thể đăng nhập, đăng ký, xem danh sách sự kiện, tìm kiếm, lọc sự kiện, xem chi tiết, quản lý hồ sơ và sử dụng các giao diện mời bạn bè, chia sẻ sự kiện.

**Trạng thái hiện tại:** Frontend đã được xây dựng và có thể chạy thử bằng Expo Go hoặc Android Emulator. Các chức năng cần máy chủ, cơ sở dữ liệu và xác thực thực tế chưa được tích hợp.

---

## 1. Công nghệ sử dụng

| Công nghệ               | Vai trò                                             |
| ----------------------- | --------------------------------------------------- |
| React Native            | Xây dựng giao diện ứng dụng di động                 |
| Expo                    | Môi trường phát triển và chạy ứng dụng React Native |
| JavaScript              | Ngôn ngữ lập trình chính                            |
| JSX                     | Xây dựng cấu trúc giao diện trong React Native      |
| React Hooks             | Quản lý trạng thái và dữ liệu giao diện             |
| React Native StyleSheet | Tổ chức và định dạng giao diện                      |
| Expo Go                 | Chạy thử ứng dụng trên điện thoại                   |
| VS Code                 | Môi trường viết và chỉnh sửa mã nguồn               |
| Android Emulator        | Mô phỏng thiết bị Android để kiểm thử               |

### Các thư viện React Native được sử dụng

- `react-native`: Các thành phần giao diện như View, Text, TextInput, Pressable, ScrollView, Modal và Alert.
- `react`: Sử dụng các Hooks như `useState` và `useMemo`.
- `expo`: Cung cấp môi trường chạy và phát triển ứng dụng.

> Các thư viện cần thiết được khai báo trong file `package.json` của dự án.

---

## 2. Yêu cầu môi trường

Trước khi chạy dự án, cần chuẩn bị:

- Node.js phiên bản LTS.
- npm (được cài đặt cùng Node.js).
- Visual Studio Code.
- Expo Go trên điện thoại Android hoặc iOS, hoặc Android Emulator.
- Kết nối Internet trong quá trình cài đặt các gói và chạy ứng dụng qua Expo Go.

Kiểm tra phiên bản Node.js và npm:

```powershell
node -v
npm -v
```

---

## 3. Cài đặt và chạy dự án trên Windows

### Bước 1: Mở dự án

Giải nén mã nguồn dự án vào máy tính.

Mở thư mục `EventHub_Onboarding_ReactNative` bằng Visual Studio Code.

Có thể mở Terminal trong VS Code bằng tổ hợp phím:

```text
Ctrl + `
```

### Bước 2: Cài đặt thư viện

Tại thư mục gốc của dự án, chạy lệnh:

```powershell
npm install
```

Lệnh này cài đặt các thư viện được khai báo trong `package.json`.

### Bước 3: Khởi động Expo

Chạy lệnh:

```powershell
npx expo start
```

Sau khi khởi động, Expo sẽ hiển thị mã QR trong Terminal hoặc trang phát triển Expo.

### Bước 4: Chạy ứng dụng trên điện thoại

1. Cài đặt ứng dụng Expo Go trên điện thoại.
2. Đảm bảo điện thoại và máy tính có thể kết nối với nhau qua mạng.
3. Mở Expo Go.
4. Quét mã QR được hiển thị từ Expo.
5. Chờ ứng dụng tải và khởi chạy.

### Bước 5: Chạy trên Android Emulator

1. Khởi động Android Emulator.
2. Mở Terminal tại thư mục dự án.
3. Chạy:

```powershell
npx expo start
```

4. Nhấn phím `a` trong cửa sổ Terminal để mở ứng dụng trên Android Emulator.

### Bước 6: Xóa cache khi gặp lỗi

Trong trường hợp Expo lưu cache cũ hoặc giao diện chưa cập nhật, dừng tiến trình bằng `Ctrl + C`, sau đó chạy:

```powershell
npx expo start --clear
```

---

## 4. Các chức năng của ứng dụng

### 4.1. Nhóm màn hình tài khoản

**Sign in – Đăng nhập**

- Nhập địa chỉ email.
- Nhập mật khẩu.
- Hiện hoặc ẩn mật khẩu.
- Bật/tắt Remember Me.
- Kiểm tra dữ liệu nhập và định dạng email.
- Chuyển sang màn hình Sign up.
- Hiển thị thông báo hướng dẫn khi chọn Forgot Password.
- Có giao diện đăng nhập bằng Google và Facebook.

**Sign up – Đăng ký**

- Nhập họ tên.
- Nhập địa chỉ email.
- Nhập mật khẩu.
- Xác nhận mật khẩu.
- Hiện hoặc ẩn mật khẩu cho từng trường.
- Kiểm tra các trường bắt buộc.
- Kiểm tra định dạng email.
- Kiểm tra mật khẩu tối thiểu 6 ký tự.
- Kiểm tra mật khẩu xác nhận có khớp hay không.
- Chuyển về màn hình Sign in.

**Reset Password – Đặt lại mật khẩu**

- Giao diện nhập thông tin để bắt đầu quy trình đặt lại mật khẩu.
- Có nút quay lại màn hình trước.

**Verification – Xác minh**

- Giao diện nhập mã OTP gồm 4 chữ số.
- Minh họa bước xác minh tài khoản sau khi yêu cầu đặt lại mật khẩu.

**Onboarding – Giới thiệu ứng dụng**

- Màn hình giới thiệu ứng dụng từ bước phát triển trước.
- Được giữ lại trong mã nguồn.
- Có thể tích hợp làm màn hình đầu tiên của ứng dụng trong luồng khởi động sau này.

### 4.2. Nhóm màn hình khám phá sự kiện

**Home – Trang chủ**

- Hiển thị các sự kiện nổi bật và sự kiện sắp diễn ra.
- Hiển thị danh mục sự kiện.
- Hiển thị sự kiện gần người dùng theo dữ liệu mẫu.
- Tìm kiếm sự kiện từ trang chủ.
- Chuyển đến bộ lọc sự kiện.
- Chuyển đến bản đồ.
- Chuyển đến danh sách sự kiện.
- Mở trang chi tiết sự kiện.
- Lưu hoặc bỏ lưu sự kiện.
- Mở Menu và Notifications.
- Mở giao diện Invite Friend.

**Search – Tìm kiếm**

- Nhập từ khóa tìm kiếm.
- Hiển thị các sự kiện phù hợp với từ khóa.
- Hỗ trợ thao tác quay lại màn hình trước.

**Events List – Danh sách sự kiện**

- Hiển thị danh sách các sự kiện.
- Cho phép mở chi tiết từng sự kiện.
- Hỗ trợ xem thêm các sự kiện đang có trong dữ liệu mẫu.

**Empty Events – Trạng thái không có sự kiện**

- Hiển thị giao diện khi không tìm thấy sự kiện phù hợp.
- Cung cấp thao tác quay lại hoặc tiếp tục khám phá.

**Filter – Bộ lọc**

- Hiển thị giao diện lựa chọn tiêu chí lọc sự kiện.
- Hỗ trợ lựa chọn các tiêu chí trên giao diện.
- Áp dụng bộ lọc để cập nhật danh sách sự kiện theo dữ liệu hiện có.

**Map View – Bản đồ**

- Hiển thị giao diện bản đồ sự kiện.
- Minh họa vị trí của các sự kiện.
- Hỗ trợ thao tác quay lại và điều hướng.

### 4.3. Nhóm màn hình chi tiết sự kiện

**Event Details – Chi tiết sự kiện**

- Hiển thị tên sự kiện.
- Hiển thị ngày và thời gian tổ chức.
- Hiển thị địa điểm.
- Hiển thị số lượng người tham gia.
- Hiển thị thông tin người tổ chức.
- Lưu hoặc bỏ lưu sự kiện.
- Theo dõi hoặc bỏ theo dõi người tổ chức.
- Mở hồ sơ người tổ chức.
- Mời bạn bè tham gia sự kiện.
- Chia sẻ sự kiện.
- Hiển thị nút mua vé và thông báo minh họa cho thao tác mua vé.

**Organizer Profile – Hồ sơ người tổ chức**

- Hiển thị thông tin người tổ chức.
- Hiển thị phần giới thiệu.
- Hiển thị danh sách sự kiện.
- Hiển thị đánh giá.
- Có các tab ABOUT, EVENT và REVIEWS.
- Hỗ trợ thao tác theo dõi người tổ chức.

### 4.4. Nhóm màn hình cá nhân và tiện ích

**Menu – Menu ứng dụng**

- Cung cấp các lựa chọn điều hướng đến những màn hình khác.
- Hỗ trợ truy cập hồ sơ cá nhân và thông báo.

**My Profile – Hồ sơ cá nhân**

- Hiển thị thông tin người dùng.
- Hiển thị thông tin hồ sơ và các mục liên quan.
- Hỗ trợ giao diện chỉnh sửa thông tin cá nhân.
- Hiển thị các thông tin thống kê và sở thích theo dữ liệu mẫu.

**Notifications – Thông báo**

- Hiển thị danh sách thông báo mẫu.
- Minh họa các thao tác chấp nhận hoặc từ chối lời mời.
- Có giao diện xử lý khi không còn thông báo.

**Empty Notifications – Không có thông báo**

- Hiển thị trạng thái danh sách thông báo trống.
- Hỗ trợ quay lại màn hình trước.

**Invite Friend – Mời bạn bè**

- Hiển thị danh sách bạn bè mẫu.
- Tìm kiếm bạn bè.
- Chọn hoặc bỏ chọn người cần mời.
- Hiển thị thao tác mời bạn bè.

**Share – Chia sẻ**

- Hiển thị giao diện chia sẻ sự kiện.
- Hỗ trợ mở bảng chia sẻ của hệ điều hành thông qua React Native Share.
- Minh họa đường dẫn chia sẻ sự kiện.

---

## 5. Cấu trúc thư mục dự án

Cấu trúc mã nguồn chính:

```text
EventHub_Onboarding_ReactNative/
│
├── App.js
├── app.json
├── package.json
├── package-lock.json
├── README.md
│
└── src/
    │
    ├── components/
    │   ├── AuthButton.js
    │   ├── AuthField.js
    │   ├── EventHubLogo.js
    │   └── EventMapIllustration.js
    │
    ├── screens/
    │   ├── OnboardingScreen.js
    │   ├── SignInScreen.js
    │   ├── SignUpScreen.js
    │   ├── ResetPasswordScreen.js
    │   ├── VerificationScreen.js
    │   ├── HomeScreen.js
    │   ├── EventDetailsScreen.js
    │   ├── MenuScreen.js
    │   ├── MapViewScreen.js
    │   ├── SearchScreen.js
    │   ├── EmptyEventsScreen.js
    │   ├── EventsListScreen.js
    │   ├── FilterScreen.js
    │   ├── MyProfileScreen.js
    │   ├── OrganizerProfileScreen.js
    │   ├── NotificationsScreen.js
    │   ├── EmptyNotificationsScreen.js
    │   ├── InviteFriendScreen.js
    │   └── ShareScreen.js
    │
    ├── styles/
    │   ├── SignInScreen.styles.js
    │   ├── SignUpScreen.styles.js
    │   ├── ResetPasswordScreen.styles.js
    │   ├── VerificationScreen.styles.js
    │   ├── HomeScreen.styles.js
    │   ├── EventDetailsScreen.styles.js
    │   ├── MenuScreen.styles.js
    │   ├── MapViewScreen.styles.js
    │   ├── SearchScreen.styles.js
    │   ├── EmptyEventsScreen.styles.js
    │   ├── EventsListScreen.styles.js
    │   ├── FilterScreen.styles.js
    │   ├── MyProfileScreen.styles.js
    │   ├── OrganizerProfileScreen.styles.js
    │   ├── NotificationsScreen.styles.js
    │   ├── EmptyNotificationsScreen.styles.js
    │   ├── InviteFriendScreen.styles.js
    │   └── ShareScreen.styles.js
    │
    └── theme/
        └── colors.js
```

### Vai trò các thư mục và tệp

| Tệp / thư mục         | Chức năng                                                |
| --------------------- | -------------------------------------------------------- |
| `App.js`              | Thành phần gốc, quản lý màn hình và điều hướng           |
| `app.json`            | Cấu hình ứng dụng Expo                                   |
| `package.json`        | Khai báo thông tin dự án và thư viện                     |
| `src/components/`     | Chứa các thành phần giao diện có thể tái sử dụng         |
| `src/screens/`        | Chứa mã nguồn các màn hình                               |
| `src/styles/`         | Chứa các tệp định dạng giao diện riêng cho từng màn hình |
| `src/theme/colors.js` | Quản lý màu sắc chủ đạo của ứng dụng                     |

**Lưu ý:** Cấu trúc trên mô tả các tệp chính của dự án. Khi làm việc thực tế, nên giữ nguyên các tệp cấu hình và thư mục khác đã có trong mã nguồn.

---

## 6. Tổ chức giao diện và điều hướng

### 6.1. Tổ chức giao diện

Dự án chia phần giao diện thành hai phần chính:

- **Screen:** Chứa cấu trúc và xử lý thao tác của từng màn hình.
- **Styles:** Chứa các thuộc tính định dạng như màu nền, kích thước, khoảng cách, căn chỉnh và kiểu chữ.

Cách tổ chức này giúp mã nguồn dễ đọc, dễ bảo trì và thuận tiện khi thay đổi thiết kế.

### 6.2. Điều hướng màn hình

Tệp `App.js` chịu trách nhiệm quản lý luồng điều hướng giữa các màn hình.

Các thao tác điều hướng được truyền xuống màn hình thông qua props và được gọi khi người dùng nhấn vào các thành phần giao diện.

Luồng điều hướng chính:

```text
Sign in
   │
   └── Sign up
          │
          └── Home
               │
               ├── Menu
               │    └── My Profile
               │
               ├── Notifications
               │    └── Empty Notifications
               │
               ├── Search
               ├── Filter
               ├── Map View
               ├── Events List
               │
               ├── Event Details
               │    ├── Organizer Profile
               │    ├── Invite Friend
               │    └── Share
               │
               └── Invite Friend
```

Một số màn hình như Invite Friend và Share được hiển thị dưới dạng giao diện phủ lên màn hình hiện tại.

---

## 7. Các chức năng đã triển khai và giới hạn hiện tại

Dự án hiện tập trung vào giao diện frontend và luồng thao tác. Vì vậy cần phân biệt giữa chức năng đã có giao diện xử lý và chức năng cần tích hợp hệ thống phía máy chủ.

| Chức năng                    | Trạng thái hiện tại                      |
| ---------------------------- | ---------------------------------------- |
| Hiển thị giao diện Sign in   | Đã triển khai                            |
| Hiển thị giao diện Sign up   | Đã triển khai                            |
| Kiểm tra dữ liệu nhập        | Đã triển khai ở mức frontend             |
| Điều hướng giữa các màn hình | Đã triển khai                            |
| Hiển thị danh sách sự kiện   | Dữ liệu mẫu                              |
| Tìm kiếm sự kiện             | Xử lý trên dữ liệu mẫu                   |
| Lọc sự kiện                  | Xử lý trên dữ liệu mẫu                   |
| Xem chi tiết sự kiện         | Đã triển khai giao diện                  |
| Lưu sự kiện                  | Trạng thái giao diện trong ứng dụng      |
| Theo dõi người tổ chức       | Trạng thái giao diện trong ứng dụng      |
| Hiển thị hồ sơ cá nhân       | Đã triển khai giao diện                  |
| Hiển thị thông báo           | Dữ liệu mẫu                              |
| Mời bạn bè                   | Giao diện minh họa                       |
| Chia sẻ sự kiện              | Sử dụng bảng chia sẻ của hệ điều hành    |
| Mua vé                       | Chưa tích hợp thanh toán                 |
| Đăng nhập Google/Facebook    | Chưa tích hợp OAuth thực tế              |
| Xác thực OTP                 | Chưa kết nối dịch vụ gửi mã              |
| Đặt lại mật khẩu             | Chưa kết nối API                         |
| Lưu dữ liệu người dùng       | Chưa kết nối cơ sở dữ liệu               |
| Đồng bộ sự kiện từ máy chủ   | Chưa triển khai backend                  |
| Thông báo đẩy                | Chưa tích hợp hệ thống Push Notification |

Các trạng thái lưu, theo dõi và lựa chọn trong phiên bản hiện tại chủ yếu phục vụ minh họa giao diện. Chưa đảm bảo lưu trữ lâu dài sau khi đóng ứng dụng.

---

## 8. Hướng dẫn chỉnh sửa mã nguồn

### Chỉnh sửa màn hình đăng nhập

```text
src/screens/SignInScreen.js
src/styles/SignInScreen.styles.js
```

### Chỉnh sửa màn hình đăng ký

```text
src/screens/SignUpScreen.js
src/styles/SignUpScreen.styles.js
```

### Chỉnh sửa trang chủ

```text
src/screens/HomeScreen.js
src/styles/HomeScreen.styles.js
```

### Chỉnh sửa trang chi tiết sự kiện

```text
src/screens/EventDetailsScreen.js
src/styles/EventDetailsScreen.styles.js
```

### Chỉnh sửa màu sắc chủ đạo

```text
src/theme/colors.js
```

### Chỉnh sửa thành phần dùng chung

```text
src/components/
```

### Chỉnh sửa điều hướng

```text
App.js
```

Sau khi chỉnh sửa mã nguồn, lưu file và kiểm tra lại ứng dụng trên Expo Go hoặc Android Emulator.

---

## 9. Xử lý một số lỗi thường gặp

### Lỗi không nhận lệnh npm hoặc node

Kiểm tra Node.js đã được cài đặt và thêm vào PATH hay chưa.

Chạy:

```powershell
node -v
npm -v
```

Nếu không nhận lệnh, cần cài đặt lại Node.js LTS.

### Lỗi thiếu thư viện

Tại thư mục dự án, chạy:

```powershell
npm install
```

Sau đó khởi động lại Expo:

```powershell
npx expo start
```

### QR code không quét được

- Kiểm tra kết nối mạng giữa điện thoại và máy tính.
- Đảm bảo Expo Go đã được cài đặt.
- Có thể thử chế độ kết nối tunnel:

```powershell
npx expo start --tunnel
```

### Giao diện không cập nhật sau khi sửa mã nguồn

Dừng Expo bằng `Ctrl + C`, sau đó chạy:

```powershell
npx expo start --clear
```

### Ứng dụng báo lỗi khi chạy

- Kiểm tra thông báo lỗi trong Terminal.
- Kiểm tra đường dẫn import giữa các màn hình và file styles.
- Kiểm tra tên file có đúng chữ hoa, chữ thường hay không.
- Kiểm tra các thư viện đã được cài đặt đầy đủ.

---

## 10. Hướng phát triển tiếp theo

Các chức năng có thể được bổ sung để chuyển EventHub từ giao diện frontend thành ứng dụng có khả năng sử dụng thực tế:

1. **Xây dựng Backend API:** Xây dựng các API phục vụ đăng nhập, đăng ký, quản lý người dùng và sự kiện.
2. **Tích hợp cơ sở dữ liệu:** Lưu trữ thông tin tài khoản, sự kiện, vé, thông báo và danh sách bạn bè.
3. **Xác thực tài khoản:** Tích hợp xác thực email, OTP và đăng nhập Google/Facebook.
4. **Hoàn thiện quản lý sự kiện:** Cho phép tạo, chỉnh sửa, xóa và đăng ký tham gia sự kiện.
5. **Tích hợp thanh toán:** Xây dựng quy trình mua vé và xác nhận giao dịch.
6. **Thông báo đẩy:** Tích hợp hệ thống Push Notification để gửi thông báo khi có sự kiện hoặc lời mời mới.
7. **Bản đồ và vị trí:** Tích hợp dịch vụ bản đồ và vị trí thực tế để hiển thị sự kiện gần người dùng.
8. **Lưu trữ dữ liệu:** Đồng bộ hồ sơ, sự kiện đã lưu và trạng thái theo dõi với máy chủ.

---

## 11. Kết luận

EventHub Mobile là dự án phát triển ứng dụng di động sử dụng React Native và Expo. Dự án đã xây dựng được các giao diện chính, tổ chức mã nguồn theo từng màn hình, tách riêng phần styles và triển khai luồng điều hướng giữa các chức năng.

Phiên bản hiện tại đóng vai trò là nền tảng frontend để tiếp tục phát triển. Trong các giai đoạn tiếp theo, dự án có thể được tích hợp Backend API, cơ sở dữ liệu, xác thực tài khoản, thanh toán và hệ thống thông báo để đáp ứng các nhu cầu sử dụng thực tế.

---

**Tên dự án:** EventHub Mobile  
**Nền tảng:** Android / iOS (thông qua React Native và Expo)  
**Ngôn ngữ lập trình:** JavaScript  
**Framework:** React Native  
**Môi trường phát triển:** Expo, Visual Studio Code  
**Trạng thái:** Frontend đang phát triển, có thể chạy thử bằng Expo Go hoặc Android Emulator.
