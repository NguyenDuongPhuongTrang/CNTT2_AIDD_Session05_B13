# Quy ước dự án đặt phòng

## Nền tảng & cấu hình
- Frontend dùng React + Vite; cổng API là 5191.

## Giao diện & thiết kế
- Màu chính là `#b3121b`; nút bấm bo góc `8px`, danh sách hiển thị bằng thẻ (không dùng bảng).
- Ngày hiển thị dạng `"Thứ Hai, 14/12"`, giờ hiển thị dạng `"09:00–10:00"`.
- Không dùng hộp `confirm()`; xác nhận ngay trên giao diện.
- Khi dựng hoặc sửa màn **Tổng quan**, đọc và bám sát tài liệu thiết kế trong `docs/design/README.md` và ảnh mẫu `docs/design/tong-quan-v1.png`.

## Dữ liệu & API (không làm mất thông tin)
- Hủy lịch không xóa dòng, chỉ ghi `cancelled_at`.
- Không được xóa phòng đã từng có lịch.
- Khi tổng hợp số liệu ở màn Tổng quan, không xóa hay ẩn hoàn toàn dữ liệu đã hủy: giữ nguyên bản ghi lịch sử trong SQLite và trả tách biệt số lịch hiệu lực (`cancelled_at IS NULL`) với số lịch đã hủy (`cancelled_at IS NOT NULL`).
- Trùng giờ cùng phòng thì API trả mã `409`.
- Giữ nguyên hợp đồng và hoạt động của các API hiện có (`/api/rooms`, `/api/bookings`, `/cancel`, `/reschedule`).
