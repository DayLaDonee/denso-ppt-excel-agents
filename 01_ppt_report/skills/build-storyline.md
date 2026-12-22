# Skill: build-storyline

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng mới có ý tưởng, dữ liệu thô hoặc danh sách ghi chú rời rạc và cần dựng **khung mạch báo cáo tổng thể** (số lượng slide, thứ tự trình bày, thông điệp từng slide) trước khi đi vào thiết kế chi tiết.

## 2. Thông tin cần hỏi (Inputs)
- Chủ đề báo cáo & mục tiêu cần chốt (báo cáo tiến độ, xin phê duyệt, phân tích sự cố, đề xuất cải tiến).
- Đối tượng nghe (quản lý trực tiếp, giám đốc nhà máy, đối tác Nhật...) và thời lượng trình bày (nếu có).
- Các ý chính / dữ liệu hiện có.

## 3. Các bước xử lý (Steps)
1. Chọn cấu trúc mạch phù hợp (tham chiếu `report_storyline_templates.md` trong Knowledge):
   - **Báo cáo tiến độ / KPI:** Tóm tắt kết quả (Executive Summary) → Chỉ số chính → Vấn đề/Lệch kế hoạch → Hành động khắc phục → Kế hoạch kỳ tới.
   - **Đề xuất / Xin phê duyệt:** Kết luận & Đề nghị → Bối cảnh/Vấn đề → So sánh phương án → Hiệu quả/Chi phí → Lộ trình & Cần duyệt.
2. Ấn định số slide hợp lý (mặc định ~1–2 phút/slide; tránh dàn trải).
3. Viết trước `[ACTION TITLE]` dạng kết luận cho từng slide sao cho chỉ cần đọc lướt các tiêu đề theo thứ tự đã hiểu trọn vẹn câu chuyện.
4. Gợi ý loại hình trực quan (`[VISUAL]`) chủ đạo cho từng slide và đánh dấu `[CẦN XÁC NHẬN]` cho số liệu còn thiếu.

## 4. Mẫu kết quả (Output)
```markdown
### Thông tin khung báo cáo
- **Mục tiêu chốt:** [1 câu rõ ràng]
- **Đối tượng nghe:** [Vai trò] | **Số slide đề xuất:** [N slide]

### Bảng mạch báo cáo (Storyline)
| Slide | Vai trò trong mạch | [ACTION TITLE] (Tiêu đề kết luận) | [VISUAL] gợi ý | Dữ liệu cần chuẩn bị |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Executive Summary | [Kết luận tổng quan 1 dòng] | 3 thẻ KPI nổi bật | [CẦN XÁC NHẬN: số KPI chốt] |
| 2 | Thực trạng / Vấn đề | [Nêu rõ khoảng cách hiện tại so với mục tiêu] | Biểu đồ cột so sánh Target vs Actual | Bảng số liệu 6 tháng |
| 3 | Giải pháp / Kế hoạch | [Nêu phương án chọn & hiệu quả kỳ vọng] | Bảng so sánh 2 cột / Timeline | Mốc thời gian & PIC |
| 4 | Đề xuất & Next Steps | [Cần phê duyệt gì / ai làm gì tiếp theo] | Bảng Action Items (PIC–Việc–Hạn) | Danh sách PIC |
```
