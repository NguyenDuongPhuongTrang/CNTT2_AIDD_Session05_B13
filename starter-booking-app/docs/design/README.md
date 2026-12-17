# Thiết kế màn mới: Tổng quan tình hình đặt phòng

## 1. Nhu cầu người dùng

- **Người dùng chính:** Chị Linh (quản lý vận hành văn phòng) và nhân viên đặt phòng (Nam, Hà).
- **Vấn đề:** Người dùng than *"Tôi không nhìn được tình hình chung."* Hiện ứng dụng chỉ có danh sách phòng tĩnh (`Phòng họp`), form đặt (`Đặt phòng`), và lịch cá nhân của `Nam` (`Lịch của tôi`), chưa nhìn được toàn bộ bức tranh sử dụng phòng trong ngày.
- **Quyết định cần hỗ trợ trên màn Tổng quan:**
  1. Trong ngày đang xem có bao nhiêu lịch hiệu lực, bao nhiêu phòng đã có lịch / còn trống hoàn toàn, và có bao nhiêu lịch đã hủy (không làm mất thông tin lịch sử).
  2. Phòng nào đang bận vào khung giờ nào để chọn nhanh phòng còn trống mà không bị đụng lỗi trùng giờ (`409`).
  3. Ai đang đặt phòng nào và cho cuộc họp gì.

## 2. Hai phương án thiết kế & lý do chọn

- **Phương án 1 (Được chọn): Thẻ KPI tóm tắt + Lưới thẻ tình trạng từng phòng theo ngày**
  - Thanh chọn ngày ở đầu trang (mặc định `2026-12-14` để khớp dữ liệu mẫu hiện có, kèm nhãn ngày dạng `"Thứ Hai, 14/12"`).
  - 3 thẻ KPI: **Lịch hiệu lực**, **Phòng có lịch** (`số phòng có lịch / tổng số phòng`), **Lịch đã hủy** (giữ số liệu đối soát, không làm mất thông tin).
  - Lưới thẻ từng phòng: mỗi thẻ hiển thị tên phòng, sức chứa, badge số lịch hiệu lực (hoặc `"Trống cả ngày"`), danh sách các khung giờ hiệu lực (`09:00–10:00 · Họp nhóm tuần (Nam)`), số lịch đã hủy của phòng nếu có, và nút **"Đặt phòng này"** chuyển sang màn `Đặt phòng` với phòng và ngày đã chọn sẵn.
- **Phương án 2: Bảng ma trận khung giờ theo phòng (Time-slot Grid / Table)**
  - Trục dọc là các khung giờ `08:00–18:00`, trục ngang là các phòng.
  - Không chọn vì khung chứa chính chỉ rộng `860px` (`src/styles.css`), bảng nhiều cột dễ tràn ngang trên màn hình nhỏ và không đồng bộ với phong cách hiển thị bằng thẻ của dự án.
- **Lý do chọn Phương án 1:** Đáp ứng đủ 3 quyết định của người dùng chỉ trên 1 màn hình, đồng bộ 100% với giao diện thẻ, bo góc `8px` và màu chính `#b3121b` hiện có.

## 3. Ảnh thiết kế mẫu

![Mockup màn Tổng quan](./tong-quan-v1.png)

## 4. Sơ đồ dữ liệu (Mermaid)

```mermaid
erDiagram
    ROOMS ||--o{ BOOKINGS : "duoc_dat_trong"
    ROOMS {
        INTEGER id PK
        TEXT name
        INTEGER capacity
    }
    BOOKINGS {
        INTEGER id PK
        INTEGER room_id FK
        TEXT owner
        TEXT title
        TEXT date
        TEXT start_time
        TEXT end_time
        TEXT cancelled_at "NULL = hieu luc; co gia tri = da huy (khong xoa dong)"
    }
```

> **Quy tắc bảo toàn dữ liệu:** Bảng `bookings` giữ nguyên cả bản ghi có `cancelled_at IS NOT NULL`. API tổng quan đếm tách biệt lịch hiệu lực và lịch đã hủy thay vì xóa hay bỏ qua hoàn toàn dữ liệu đã hủy.

## 5. Đặc tả API

### `GET /api/overview?date=YYYY-MM-DD`

- **Tham số:** `date` (tùy chọn, định dạng `YYYY-MM-DD`; nếu bỏ trống thì mặc định `2026-12-14`). Nếu `date` không đúng định dạng `YYYY-MM-DD`, trả mã `400` với `{ "error": "Ngày không hợp lệ" }`.
- **Phản hồi `200 OK`:**

```json
{
  "date": "2026-12-14",
  "summary": {
    "activeBookings": 2,
    "busyRooms": 2,
    "totalRooms": 3,
    "cancelledBookings": 0
  },
  "rooms": [
    {
      "id": 1,
      "name": "Phòng Sen",
      "capacity": 6,
      "activeCount": 1,
      "cancelledCount": 0,
      "bookings": [
        {
          "id": 1,
          "title": "Họp nhóm tuần",
          "owner": "Nam",
          "startTime": "09:00",
          "endTime": "10:00"
        }
      ]
    }
  ]
}
```

- **Quy tắc sắp xếp:** `rooms` sắp theo `id ASC`; `bookings` trong mỗi phòng chỉ gồm các lịch có `cancelled_at IS NULL` và sắp theo `start_time ASC`. `cancelledBookings` và `cancelledCount` đếm các bản ghi cùng `date` có `cancelled_at IS NOT NULL`.

## 6. Luồng dữ liệu (Mermaid)

```mermaid
sequenceDiagram
    actor User as Nguoi dung
    participant App as App (main.jsx)
    participant Overview as Overview.jsx
    participant API as server/index.js
    participant DB as SQLite (data.db)

    User->>App: Mo tab "Tong quan" (mac dinh) hoac doi ngay
    App->>Overview: Render voi selectedDate & onBookRoom
    Overview->>API: GET /api/overview?date=YYYY-MM-DD
    API->>DB: Truy van rooms + bookings (gom ca cancelled_at IS NULL va IS NOT NULL)
    DB-->>API: Danh sach phong & lich trong ngay
    API-->>Overview: 200 OK { date, summary, rooms }
    Overview-->>User: Hien 3 the KPI + luoi the phong + khung gio da dat
    User->>Overview: Bam "Dat phong nay" tren 1 the phong
    Overview->>App: onBookRoom(room.id, selectedDate)
    App->>User: Chuyen sang man "Dat phong" voi phong va ngay da chon san
```

