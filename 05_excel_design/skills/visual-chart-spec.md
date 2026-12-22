# Skill: visual-chart-spec

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng có bảng số liệu trên Excel nhưng chưa biết **nên vẽ loại biểu đồ nào cho dễ hiểu nhất**, hoặc biểu đồ hiện tại quá rối và cần tinh chỉnh để nhìn đẹp trên Excel lẫn khi copy sang PowerPoint.

## 2. Thông tin cần hỏi (Inputs)
- Thông điệp chính muốn người xem nhận ra từ dữ liệu (so sánh các nhóm, xem xu hướng theo thời gian, tỷ trọng, tìm nguyên nhân lớn nhất Pareto, hay đối chiếu Kế hoạch vs Thực tế).
- Cấu trúc bảng dữ liệu (tên các cột và khoảng số lượng dòng/nhóm).

## 3. Các bước xử lý (Steps)
1. Đối chiếu mục tiêu trình bày với `chart_selection_guide_template.csv` để chọn **1 loại biểu đồ tối ưu nhất** (và 1 phương án thay thế nếu cần).
2. Chỉ rõ cấu hình chi tiết trên Excel:
   - **Trục X (Category)**, **Trục Y chính (Primary Axis)**, **Trục Y phụ (Secondary Axis — nếu là Combo Chart)**, và **Series / Legend**.
3. Đưa **3–4 thao tác dọn rác biểu đồ (Declutter)** để biểu đồ đạt chuẩn trình chiếu:
   - Bỏ viền ngoài, làm mờ hoặc xóa đường lưới ngang thừa, gắn trực tiếp `Data Labels` ở điểm trọng tâm, và đặt tiêu đề dạng kết luận.
4. Cảnh báo lỗi hay gây hiểu nhầm (ví dụ: cắt trục Y không bắt đầu từ 0 ở biểu đồ cột, dùng Pie Chart cho > 5 nhóm).

## 4. Mẫu kết quả (Output)
```markdown
## Khuyến nghị Thiết kế Biểu đồ [VISUAL]

- **Loại biểu đồ khuyến nghị:** **[Tên chart tiếng Anh trên Excel, vd: Combo Chart — Clustered Column + Line on Secondary Axis]**
- **Lý do phù hợp:** [1 câu ngắn bám đúng thông điệp người dùng]

### Cấu hình dữ liệu trên Excel
| Thành phần | Chọn cột / Giá trị | Ghi chú hiển thị |
| :--- | :--- | :--- |
| **Trục X (Horizontal)** | `[Cột Thời gian / Nhóm]` | Sắp xếp theo thứ tự thời gian hoặc giảm dần |
| **Trục Y chính (Cột)** | `[Cột Thực tế & Kế hoạch]` | Cột Kế hoạch màu xám nhạt; Thực tế màu xanh/đỏ nhấn |
| **Trục Y phụ (Đường)** | `[Cột % Đạt / Tỷ lệ NG]` | Hiển thị đường liền + điểm đánh dấu (Markers) |
| **Tiêu đề biểu đồ** | `[Action Title ngắn gọn nêu kết luận]` | Bỏ chữ mặc định *"Chart Title"* |

### 4 bước tinh chỉnh cho đẹp (Copy sang PPT không vỡ)
1. Bật **Data Labels** chỉ cho chuỗi trọng tâm (hoặc điểm đạt đỉnh/vượt ngưỡng).
2. Chuyển **Legend** lên trên cùng (`Top`) hoặc ghi nhãn trực tiếp sát đường để tăng diện tích biểu đồ.
3. Giữ **trục Y của biểu đồ cột bắt đầu từ `0`** để không bóp méo tỷ lệ so sánh.
4. Khi dán sang PowerPoint: chọn `Paste Special → Picture (SVG/Enhanced Metafile)` nếu muốn cố định bố cục, hoặc `Keep Source Formatting` nếu cần cập nhật động.
```
