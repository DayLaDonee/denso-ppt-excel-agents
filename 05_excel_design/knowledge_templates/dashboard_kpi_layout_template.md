# Mẫu Bố cục Dashboard KPI Chuẩn trên Excel (Dashboard KPI Layout Template)

> **Hướng dẫn:** Tùy chỉnh danh sách KPI và màu nhận diện của phòng ban DENSO trong file này rồi upload vào **Knowledge (+)** của `CREATIVE-S5-Excel-Design`.

---

## 1. Quy chuẩn Kiến trúc File Excel Báo cáo
1. **`01_Raw_Data`:** Dữ liệu gốc dạng bảng phẳng (1 dòng tiêu đề duy nhất, không merge cell, định dạng thành Excel Table `Ctrl + T`).
2. **`02_Calc_Pivot`:** Toàn bộ PivotTable và bảng tính trung gian (ẩn hoặc tô màu tab xám).
3. **`03_Dashboard`:** Sheet hiển thị duy nhất dành cho người xem, vừa gọn trong 1 màn hình `16:9` (hoặc 1 trang A4 ngang khi xuất PDF).

---

## 2. Khung 3 Tầng Hiển thị trên `03_Dashboard`
- **Tầng 0 — Header & Bộ lọc (Hàng 1–3):**
  - Tên Dashboard + Kỳ dữ liệu + Ngày cập nhật gần nhất.
  - 2–3 `Slicer` xếp ngang (Tháng / Dây chuyền / Nhóm sản phẩm).
- **Tầng 1 — Dải KPI Cards (Hàng 5–7):**
  - Tối đa 4 thẻ ngang: `[KPI 1: Sản lượng]` | `[KPI 2: Tỷ lệ đạt %]` | `[KPI 3: Tỷ lệ lỗi NG]` | `[KPI 4: Downtime]`.
  - Mỗi thẻ gồm 3 dòng: *Tên KPI (nhỏ)* → *Giá trị thực tế (cỡ lớn, đậm)* → *So với Mục tiêu (`▲/▼` kèm màu trạng thái)*.
- **Tầng 2 — Khu vực Biểu đồ (Hàng 9–22):**
  - **Trái (55%):** Biểu đồ xu hướng theo thời gian (kèm đường Target).
  - **Phải (45%):** Biểu đồ Pareto / So sánh theo dây chuyền hoặc loại lỗi.
- **Tầng 3 — Bảng Hành động nhanh (Hàng 24–32):**
  - Tối đa 5–7 dòng trọng yếu nhất (`Hạng mục | Thực tế | Mục tiêu | Trạng thái | Ghi chú`), có **Conditional Formatting** tự tô màu cảnh báo.

---

## 3. Quy tắc Màu sắc Tối giản
| Vai trò | Mã màu gợi ý | Ứng dụng |
| :--- | :---: | :--- |
| **Màu chính (Primary)** | `#1F2937` / `#0F4C81` | Tiêu đề, cột dữ liệu thực tế |
| **Màu nền phụ (Neutral)** | `#D1D5DB` / `#F3F4F6` | Cột kế hoạch, nền thẻ KPI, đường lưới mờ |
| **Màu Đạt (OK)** | `#16A34A` (nền `#DCFCE7`) | KPI đạt mục tiêu |
| **Màu Cảnh báo (Warning)** | `#D97706` (nền `#FEF3C7`) | KPI sát ngưỡng cần theo dõi |
| **Màu Lỗi / Điểm nhấn (NG/Accent)** | `#DC0032` (nền `#FEE2E2`) | KPI không đạt, thanh lỗi lớn nhất trên Pareto |
