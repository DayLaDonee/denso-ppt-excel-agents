# Skill: drawing-diff-matrix

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng cần xuất **Bảng Diff chuẩn chi tiết** giữa 2 phiên bản bản vẽ hoặc 2 phiên bản slide/bảng thông số để copy thẳng vào **PowerPoint so sánh Before–After**, hồ sơ thay đổi thiết kế (ECN) hoặc Excel theo dõi revision.

## 2. Thông tin cần hỏi (Inputs)
- Nội dung hoặc ảnh của Bản cũ (`Rev A`) và Bản mới (`Rev B`).
- Nếu là bản vẽ kỹ thuật: ảnh có hiển thị lưới tọa độ (A–H / 1–6) hoặc số đánh dấu bong bóng (balloon number) không?

## 3. Các bước xử lý (Steps)
1. Quét tuần tự theo vùng chuẩn: **Khung tên (Title Block)** → **Kích thước & Dung sai** → **Vật liệu / Xử lý bề mặt** → **Ghi chú chung (Notes)** → **Bố cục / Hình chiếu / Sơ đồ**.
2. Phân loại mỗi dòng khác biệt theo `change_classification_template.csv` (`Kích thước`, `Dung sai`, `Vật liệu`, `Ghi chú`, `Cấu trúc/Layout`, `Thông tin quản lý`).
3. Điền đầy đủ 6 cột của Bảng Diff; nếu 1 ô không đọc rõ, ghi `[CẦN XÁC NHẬN BẰNG MẮT]` thay vì đoán.
4. Gợi ý luôn chỉ dẫn `[CALLOUT]` (khoanh đỏ điểm sửa, khoanh xanh điểm thêm) nếu người dùng định đưa ảnh Before–After lên PowerPoint.

## 4. Mẫu kết quả (Output)
```markdown
## Bảng Diff Chi tiết: [Mã bản vẽ / Tài liệu] (`[Rev A]` → `[Rev B]`)

| STT | Vị trí / Mục | Nhóm thay đổi | Bản cũ (`Rev A`) | Bản mới (`Rev B`) | Loại & Ghi chú |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | Khung tên (Title Block) | Thông tin quản lý | `Rev A` | `Rev B` | **Sửa** — Cập nhật phiên bản |
| 2 | Vùng B3 / Mục 2.1 | Kích thước | `12.0 ± 0.1 mm` | **`12.5 ± 0.05 mm`** | **Sửa** — Siết chặt dung sai |
| 3 | Ghi chú #4 | Ghi chú | *(Không có)* | `Kiểm tra 100% bề mặt` | **Thêm** — Bổ sung yêu cầu QC |
| 4 | Vùng D4 | Dung sai | `[CẦN XÁC NHẬN BẰNG MẮT]` | `[CẦN XÁC NHẬN BẰNG MẮT]` | **Cảnh báo** — Chữ quá nhỏ/mờ |

### [CALLOUT] Gợi ý đánh dấu khi dán lên Slide PowerPoint
- Dùng **đám mây / khung đỏ** khoanh mục `#2`, `#3` trên ảnh `Rev B` kèm số tròn `① ②` khớp cột STT để người xem đối chiếu trong 5 giây.
```
