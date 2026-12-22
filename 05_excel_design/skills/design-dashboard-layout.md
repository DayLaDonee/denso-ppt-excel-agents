# Skill: design-dashboard-layout

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng có một bảng dữ liệu thô trên Excel và muốn **thiết kế một trang Dashboard / Sheet báo cáo trực quan, chuyên nghiệp, dễ cập nhật định kỳ** mà không phải chỉnh tay lại từ đầu mỗi tuần/tháng.

## 2. Thông tin cần hỏi (Inputs)
- Các cột dữ liệu chính đang có (ví dụ: Ngày, Dây chuyền, Mã hàng, Kế hoạch, Thực tế, Lỗi NG).
- 3–5 chỉ số KPI quan trọng nhất người xem cần nhìn thấy ngay trong 5 giây đầu.
- Nhu cầu lọc dữ liệu (theo Tháng, Dây chuyền, Phòng ban...).

## 3. Các bước xử lý (Steps)
1. Đề xuất kiến trúc 3 sheet rõ ràng: `01_Raw_Data` (chuyển sang `Ctrl + T` Excel Table), `02_Pivot_Calc` (PivotTable / công thức `SUMIFS`/`XLOOKUP`), và `03_Dashboard` (trình bày vừa 1 màn hình 16:9 hoặc khổ in A4 ngang).
2. Vẽ sơ đồ lưới (Grid Map) chia vùng rõ theo hàng/cột:
   - **Hàng trên cùng:** Tiêu đề + Bộ lọc (`Slicer`) + Ngày cập nhật.
   - **Tầng 1 (KPI Cards):** 3–4 ô thẻ số lớn kèm chênh lệch so với mục tiêu (`▲/▼ %`).
   - **Tầng 2 (Charts chính):** Tối đa 2–3 biểu đồ bổ trợ nhau (Xu hướng + So sánh nhóm/Pareto).
   - **Tầng 3 (Bảng chi tiết ngắn):** Top 5 điểm cần hành động có **Conditional Formatting** (Đèn trạng thái hoặc Data Bar).
3. Quy định rõ bảng màu tối giản (tối đa 3 màu) và danh sách công thức/Pivot chính cần đặt ở từng vùng.

## 4. Mẫu kết quả (Output)
```markdown
## Bản thiết kế Dashboard Excel: [Tên Dashboard]

### 1. Kiến trúc 3 Sheet
- `01_Raw_Data`: Chứa bảng gốc (`tbl_RawData`), chỉ dán thêm dòng mới vào cuối bảng.
- `02_Pivot_Calc`: Chứa [N] PivotTable trung gian nuôi các biểu đồ.
- `03_Dashboard`: Bố cục vừa 1 màn hình (tắt Gridlines trong tab `View`).

### 2. Sơ đồ bố cục `03_Dashboard` (Grid Map)
| Vùng ô gợi ý | Thành phần hiển thị | Nguồn dữ liệu / Công thức chính |
| :--- | :--- | :--- |
| `B2:M3` | **Header & Slicers** (Lọc Tháng, Dây chuyền) | Chèn Slicer kết nối toàn bộ PivotTable (`Report Connections`) |
| `B5:M7` | **4 Thẻ KPI Cards** (Sản lượng, Tỷ lệ đạt, Tỷ lệ NG, Downtime) | Liên kết trực tiếp từ `02_Pivot_Calc` |
| `B9:G22` | **Biểu đồ trái:** [Loại chart — vd: Xu hướng 6 tháng] | Pivot 1 |
| `I9:M22` | **Biểu đồ phải:** [Loại chart — vd: Pareto lỗi theo dây chuyền] | Pivot 2 |
| `B24:M32` | **Bảng Top 5 vấn đề cần xử lý** | Bảng tóm tắt kèm Conditional Formatting |

### 3. Quy tắc định dạng & Conditional Formatting
- **Màu trạng thái:** Đạt (`>= Target`): Nền xanh nhạt `#DCFCE7` | Cảnh báo: Nền vàng nhạt `#FEF3C7` | Chưa đạt: Nền đỏ nhạt `#FEE2E2`.
- **Mẹo sạch mắt:** Bỏ đường lưới nền (Gridlines), bo gọn tiêu đề chữ đậm xám đậm `#333333`.
```
