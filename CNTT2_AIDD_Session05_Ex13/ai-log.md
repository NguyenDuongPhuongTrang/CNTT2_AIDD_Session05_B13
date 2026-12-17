# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Hãy định nghĩa nhu cầu người dùng, phác 2 phương án cho màn "Tổng quan" của `starter-booking-app`, chọn 1 phương án, đưa tài liệu thiết kế + ảnh mẫu + Mermaid vào `docs/design/` và bổ sung quy tắc không làm mất thông tin vào `AGENTS.md`. | Agent đã tạo `docs/design/README.md` (nhu cầu, 2 phương án, ER diagram, API `GET /api/overview`, sequence diagram), ảnh mẫu `docs/design/tong-quan-v1.png` và cập nhật `starter-booking-app/AGENTS.md`. | Đọc lại `docs/design/README.md`, mở xem ảnh `tong-quan-v1.png`, kiểm tra các quy ước trong `AGENTS.md` (đủ quy tắc không xóa/ẩn dữ liệu đã hủy). |
| 2 | (Hội thoại mới) Trong thư mục starter-booking-app, hãy dựng màn "Tổng quan" và API liên quan chỉ dựa vào AGENTS.md, docs/design/ và mã nguồn hiện có trong starter-booking-app. Sau khi xong hãy chạy npm run build trong starter-booking-app để kiểm tra, không commit. | Agent đã bổ sung `GET /api/overview` trong `server/index.js`, tạo `src/Overview.jsx`, tách `src/dateUtils.js`, cập nhật `src/main.jsx`, `src/BookingForm.jsx`, `src/MyBookings.jsx`, `src/styles.css` và chạy `npm run build` pass (33 modules). | Đọc từng file code được tạo/sửa; chạy `npm run build`; khởi động `node server/index.js` kiểm tra `GET /api/overview`, `GET /api/overview?date=2026-12-15`, `GET /api/overview?date=2026-02-30` (trả `400`), và thử `POST /api/bookings` + `PATCH .../cancel` để kiểm tra `cancelledBookings` tăng lên `1`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Trong `starter-booking-app/src/main.jsx`, nút điều hướng `"Đặt phòng"` trên thanh header gọi `setScreen('book')` thay vì reset lựa chọn phòng/ngày trước đó. Nếu người dùng bấm `"Đặt phòng này"` từ thẻ của một phòng (ví dụ chọn `Phòng Mai`, ngày `2026-12-14`), rồi chuyển sang tab khác và bấm nút `"Đặt phòng"` trên header thì form vẫn giữ `selectedRoomId` và `bookingDate` cũ.
- Phát hiện bằng cách nào: Đọc rà soát mã nguồn `starter-booking-app/src/main.jsx` và `src/BookingForm.jsx` sau khi hội thoại mới hoàn thành dựng màn.
- Đã xử lý và kiểm lại ra sao: Đã sửa nút `"Đặt phòng"` trên header trong `starter-booking-app/src/main.jsx` thành `onClick={() => handleBookRoom()}` để xóa trạng thái phòng/ngày chọn sẵn khi mở trực tiếp tab `"Đặt phòng"`; chạy lại `npm run build` (pass, 33 modules) và kiểm tra lại các endpoint `/api/overview`, `/api/rooms`, `/api/bookings`.

