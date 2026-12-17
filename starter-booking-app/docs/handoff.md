# Bàn giao

- Trạng thái hiện tại: chức năng đổi giờ đã có giao diện (`src/MyBookings.jsx`) và API lưu + kiểm tra trùng giờ (`PATCH /api/bookings/:id/reschedule` trong `server/index.js`).
- Bước tiếp theo: kiểm thử xác minh luồng đổi giờ với trường hợp giờ bị trùng (đảm bảo API trả mã `409` và giao diện hiển thị lỗi rõ ràng).

