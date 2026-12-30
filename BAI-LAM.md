# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Nguyễn Ngọc Vy
- MSSV:0024419312
- Lớp:ĐHCNTT24E-IT

## Phần 1. Chức năng đã làm

|TT | Chức năng   | Kết quả |
|---|-------------|------|
| 1 | Mở ứng dụng | xong |
| 2 | Thẻ homestay| xong |
| 3 | Danh sách   | xong |
| 4 | Tìm kiếm    | xong |
| 5 | Chi tiết    | xong |
| 6 | Đặt phòng   | xong |
| 7 | Xác nhận    | xong |
| 8 | Cử chỉ      | xong |

## Phần 2. Ý tưởng của em

- Tên chức năng: Lọc khu vực & chế độ yêu thích; chọn số đêm (- / +) kèm phụ thu ăn sáng & tạm tính tổng tiền; lịch sử đặt phòng trong phiên; tinh chỉnh giao diện thẻ/chi tiết.
- Giúp ai: Người dùng tìm homestay quanh Trường nhanh hơn và ước lượng chi phí trước khi xác nhận.
- Dùng kiến thức bài nào: useState, useEffect, useMemo, FlatList, Modal, Switch, Pressable, validate regex SĐT.
- Cách dùng thử:
+ Ở danh sách, bấm chip khu vực hoặc Yêu thích, nhấn giữ thẻ để bật/tắt tim.
+ Chạm thẻ vào Chi tiết rồi bấm Đặt phòng.
+ Test lỗi bằng cách để trống hoặc nhập SĐT sai, sau đó nhập hợp lệ, chỉnh số đêm / Có ăn sáng, mở Modal và bấm Đồng ý để xem lịch sử trong phiên.