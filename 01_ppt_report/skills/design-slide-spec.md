# Skill: design-slide-spec

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng đã có mạch nội dung (hoặc dữ liệu cụ thể) và cần **bản thiết kế chi tiết (Slide Blueprint)** cho từng slide để dựng nhanh trên PowerPoint hoặc đưa vào Copilot trong PowerPoint.

## 2. Thông tin cần hỏi (Inputs)
- Nội dung/dữ liệu cần đưa lên từng slide (hoặc khung storyline vừa chốt).
- Ngôn ngữ trình bày (tiếng Việt, tiếng Anh, tiếng Nhật hoặc song ngữ).
- Ràng buộc đặc biệt (nếu có: dùng template 16:9 DENSO, cần giữ nguyên bảng số liệu cụ thể).

## 3. Các bước xử lý (Steps)
1. Chia mỗi slide đúng **1 thông điệp cốt lõi**, đặt ngay vào `[ACTION TITLE]` (≤ 15 từ).
2. Chọn `[LAYOUT]` rõ ràng (ví dụ: *2 cột Trái 60% Chart / Phải 40% Nhận xét*, *3 thẻ KPI ngang*, *Bảng so sánh Trước–Sau*).
3. Biên tập nội dung slide thành tối đa **5 bullet ngắn** (≤ 15 từ/bullet) hoặc bảng gọn, làm đậm từ khóa chính.
4. Mô tả cụ thể `[VISUAL]` (loại biểu đồ, trục dữ liệu, màu nhấn) và viết `[SPEAKER NOTES]` (3–4 câu ngắn để người trình bày nói trôi chảy trong 45–60 giây).
5. Mọi thông số thiếu bắt buộc gắn `[CẦN XÁC NHẬN: ...]`, không tự điền số giả.

## 4. Mẫu kết quả (Output)
```markdown
## Slide [Số]: [Chủ đề ngắn]

- **[ACTION TITLE]:** [Câu kết luận 1 dòng, ≤ 15 từ]
- **[LAYOUT]:** [Ví dụ: 2 cột — Trái 60% Biểu đồ đường | Phải 40% 3 nhận xét chính]

### Nội dung trên slide (Copy-ready)
- **[Từ khóa 1]:** [Ý ngắn ≤ 15 từ]
- **[Từ khóa 2]:** [Ý ngắn ≤ 15 từ]
- **[Từ khóa 3]:** [Ý ngắn ≤ 15 từ]

### [VISUAL] Chỉ dẫn hình ảnh / Biểu đồ
- **Loại:** [Ví dụ: Biểu đồ cột nhóm + đường mục tiêu]
- **Điểm nhấn màu:** Làm nổi bật cột/giá trị [X] bằng màu đỏ DENSO/màu nhấn; các cột còn lại để xám trung tính.
- **Dữ liệu cần điền:** [CẦN XÁC NHẬN: nếu thiếu số liệu cụ thể]

### [SPEAKER NOTES]
> [3–4 câu gợi ý lời thuyết trình tự nhiên, không đọc nguyên văn từng chữ trên slide.]
```
