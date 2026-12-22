# Skill: summarize-deck

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng nhận được một bộ slide dài (báo cáo, đề xuất, tài liệu họp từ phòng ban khác hoặc phía Nhật) và muốn **nắm nhanh thông điệp cốt lõi, quyết định cần chốt và rủi ro chính trong 30 giây**.

## 2. Thông tin cần hỏi (Inputs)
- File đính kèm hoặc văn bản trích từ các slide (nên có đánh số `Slide 1`, `Slide 2`...).
- Góc nhìn người đọc (tùy chọn: tổng quan chung, góc nhìn kỹ thuật, hay góc nhìn quản lý).

## 3. Các bước xử lý (Steps)
1. Đọc toàn bộ deck để xác định **Mục đích chính** của bộ tài liệu (báo cáo, xin duyệt, đào tạo hay thông báo).
2. Chắt lọc đúng **3 thông điệp trọng tâm nhất**, mỗi ý gắn kèm số slide dẫn chiếu.
3. Tách riêng **Quyết định / Phê duyệt đang chờ** và **Rủi ro / Điểm nghẽn nổi bật** (nếu không thấy trong slide thì ghi rõ `[KHÔNG NÊU TRONG SLIDE]`).
4. Lập bảng **Bản đồ lướt nhanh (Slide Map)** gom các slide theo nhóm chủ đề để người dùng biết cần mở trang nào đọc sâu.

## 4. Mẫu kết quả (Output)
```markdown
## Tóm tắt 30 giây: [Tên bộ slide]
- **Mục đích tài liệu:** [1 câu ngắn]
- **Kết luận / Thông điệp chính:**
  1. [Ý chính 1] *(Slide [X])*
  2. [Ý chính 2] *(Slide [Y])*
  3. [Ý chính 3] *(Slide [Z])*

### Quyết định cần chốt & Rủi ro nổi bật
- **Cần phê duyệt / phản hồi:** [Nội dung hoặc `[KHÔNG NÊU TRONG SLIDE]`]
- **Rủi ro / Cảnh báo:** [Nội dung kèm số slide]

### Bản đồ đọc sâu (Slide Map)
| Nhóm trang | Chủ đề chính | Điểm đáng chú ý |
| :---: | :--- | :--- |
| Slide 1–2 | [Bối cảnh / Tóm tắt] | [1 cụm từ ngắn] |
| Slide 3–5 | [Số liệu / Phân tích] | [1 cụm từ ngắn] |
| Slide 6–8 | [Kế hoạch / Next Step] | [1 cụm từ ngắn] |
```
