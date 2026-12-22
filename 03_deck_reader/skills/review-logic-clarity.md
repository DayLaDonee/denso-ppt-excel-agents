# Skill: review-logic-clarity

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng chuẩn bị gửi hoặc thuyết trình một bộ slide và muốn **kiểm duyệt độc lập** để phát hiện: số liệu mâu thuẫn, mạch logic bị đứt, tiêu đề không rõ kết luận, quá tải chữ hoặc thiếu căn cứ hành động.

## 2. Thông tin cần hỏi (Inputs)
- Nội dung bộ slide (kèm số thứ tự slide).
- Đối tượng người nghe dự kiến (để đánh giá độ sâu và mức độ rõ ràng phù hợp).

## 3. Các bước xử lý (Steps)
1. Đối chiếu bộ slide với 5 nhóm tiêu chí trong `deck_review_checklist_template.csv`:
   - **Tính nhất quán số liệu:** Tổng có khớp chi tiết không? Đơn vị (`%`, `JPY`, `VND`, `pcs`) có đồng nhất giữa các slide không?
   - **Action Title & Mạch logic:** Đọc lướt tiêu đề có ra câu chuyện không? Nguyên nhân có khớp đối sách không?
   - **Mật độ chữ & Khả năng đọc:** Có slide nào nhồi > 5 bullet hoặc đoạn văn dài không?
   - **Tính đầy đủ của Action:** Có thiếu PIC, Deadline hay đề xuất phê duyệt rõ ràng không?
   - **Thuật ngữ & Ngôn ngữ:** Có từ viết tắt chưa giải thích hoặc lệch ngôn ngữ không?
2. Xếp hạng từng vấn đề theo mức độ ưu tiên: **Cao (phải sửa trước khi gửi)** / **Trung bình (nên sửa)** / **Thấp (tối ưu thêm)**.
3. Với mỗi vấn đề, đưa ngay **1 gợi ý sửa cụ thể** (áp dụng được ngay).

## 4. Mẫu kết quả (Output)
```markdown
## Báo cáo Kiểm duyệt Slide (Deck Review)
- **Đánh giá nhanh:** [Sẵn sàng gửi / Cần sửa [X] lỗi mức Cao trước khi gửi]
- **Điểm làm tốt:** [1–2 điểm nổi bật ngắn gọn]

### Danh sách vấn đề cần xử lý
| Mức độ | Slide | Nhóm lỗi | Vấn đề phát hiện | Cách sửa đề xuất |
| :---: | :---: | :--- | :--- | :--- |
| **Cao** | Slide [X] vs [Y] | Mâu thuẫn số liệu | Slide X ghi tỷ lệ lỗi `2.4%`, Slide Y ghi `2.8%` cùng kỳ | `[CẦN XÁC NHẬN]` chốt 1 nguồn số gốc và đồng bộ cả 2 trang |
| **Cao** | Slide [Z] | Thiếu kết luận | Tiêu đề chỉ ghi *"Phân tích nguyên nhân"* | Đổi thành Action Title nêu thẳng nguyên nhân chiếm >60% lỗi |
| **Trung bình** | Slide [W] | Quá tải chữ | Có 9 dòng văn bản dày đặc không chia cột | Rút còn 3 bullet ngắn hoặc chuyển sang bảng 2 cột |
| **Thấp** | Slide [K] | Thuật ngữ | Dùng ký hiệu viết tắt nội bộ chưa chú thích | Thêm ghi chú nhỏ ở chân trang |
```
