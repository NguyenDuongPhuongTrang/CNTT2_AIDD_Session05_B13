# [Ex13] Sáng tạo: Thiết kế màn mới "Tổng quan" cho `starter-booking-app`

## 1. Vị trí sản phẩm trong repo
Toàn bộ mã nguồn và tài liệu thiết kế chạy được đã nằm trực tiếp trong `starter-booking-app/`:
- Quy ước dự án (có quy tắc **không làm mất thông tin**): [`starter-booking-app/AGENTS.md`](../starter-booking-app/AGENTS.md)
- Tài liệu thiết kế (nhu cầu, 2 phương án, sơ đồ ER, đặc tả API, luồng dữ liệu Mermaid): [`starter-booking-app/docs/design/README.md`](../starter-booking-app/docs/design/README.md)
- Ảnh mẫu giao diện: [`starter-booking-app/docs/design/tong-quan-v1.png`](../starter-booking-app/docs/design/tong-quan-v1.png)
- Backend API (`GET /api/overview?date=YYYY-MM-DD`): [`starter-booking-app/server/index.js`](../starter-booking-app/server/index.js)
- Frontend màn Tổng quan & điều hướng:
  - [`starter-booking-app/src/Overview.jsx`](../starter-booking-app/src/Overview.jsx)
  - [`starter-booking-app/src/dateUtils.js`](../starter-booking-app/src/dateUtils.js)
  - [`starter-booking-app/src/main.jsx`](../starter-booking-app/src/main.jsx)
  - [`starter-booking-app/src/BookingForm.jsx`](../starter-booking-app/src/BookingForm.jsx)
  - [`starter-booking-app/src/MyBookings.jsx`](../starter-booking-app/src/MyBookings.jsx)
  - [`starter-booking-app/src/styles.css`](../starter-booking-app/src/styles.css)

## 2. Tóm tắt nhu cầu & quy tắc nghiệp vụ
- **Ai dùng:** Chị Linh (quản lý vận hành) và nhân viên đặt phòng (Nam, Hà).
- **Quyết định cần hỗ trợ:**
  1. Trong ngày đang xem có bao nhiêu lịch hiệu lực, bao nhiêu phòng đã có lịch / còn trống hoàn toàn, và có bao nhiêu lịch đã hủy.
  2. Phòng nào đang bận khung giờ nào để chọn nhanh phòng còn trống mà không bị trùng giờ (`409`).
  3. Ai đang đặt phòng nào và cho cuộc họp gì.
- **Quy tắc dữ liệu (không làm mất thông tin):** Bảng `bookings` giữ nguyên bản ghi có `cancelled_at IS NOT NULL`; màn và API Tổng quan tách riêng `activeBookings`/`activeCount` (`cancelled_at IS NULL`) và `cancelledBookings`/`cancelledCount` (`cancelled_at IS NOT NULL`) để đối soát lịch sử, không xóa hay ẩn hẳn dữ liệu đã hủy.

## 3. Hai phương án đã phác thảo & lý do chọn
- **Phương án 1 (Được chọn):** Thanh chọn ngày (mặc định `2026-12-14`) + 3 thẻ KPI (*Lịch hiệu lực*, *Phòng có lịch*, *Lịch đã hủy*) + lưới thẻ tình trạng từng phòng kèm danh sách khung giờ đã đặt và nút `"Đặt phòng này"`.
- **Phương án 2:** Bảng ma trận khung giờ theo phòng (`08:00–18:00`).
- **Lý do chọn Phương án 1:** Đáp ứng đủ 3 quyết định trên 1 màn hình gọn nhẹ, không tràn ngang trong khung `860px` của `src/styles.css`, và giữ đúng quy ước thiết kế hiển thị bằng thẻ của dự án.

## 4. Kết quả giao dựng ở hội thoại mới & sửa chỗ lệch
- Hội thoại mới **"Dựng màn Tổng quan starter-booking-app"** chỉ dựa vào `AGENTS.md`, `docs/design/` và mã nguồn sẵn có trong `starter-booking-app` đã dựng đủ backend `GET /api/overview` và frontend `Overview.jsx`, `npm run build` thành công.
- **Chỗ lệch đã kiểm tra và sửa:** Trong `starter-booking-app/src/main.jsx`, nút `"Đặt phòng"` trên thanh điều hướng ban đầu gọi `setScreen('book')`, khiến form giữ lại `selectedRoomId` và `bookingDate` cũ nếu trước đó vừa bấm `"Đặt phòng này"` từ một thẻ phòng. Đã sửa thành `onClick={() => handleBookRoom()}` để reset về mặc định, sau đó chạy lại `npm run build` và kiểm thử API `/api/overview` (bao gồm tạo lịch rồi hủy lịch để xác nhận `cancelledBookings` tăng mà không mất bản ghi).

