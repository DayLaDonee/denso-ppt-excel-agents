# Skill: quick-reference-card

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng cần cô đọng một bộ tài liệu hướng dẫn dài thành **1 trang duy nhất (One-page Cheat Sheet / Quick Reference Card)** trên PowerPoint để in A4/A3 dán tại khu vực làm việc hoặc gửi nhanh qua Teams cho nhân viên tra cứu tức thì.

## 2. Thông tin cần hỏi (Inputs)
- Nội dung quy trình/hướng dẫn gốc (hoặc file/kịch bản vừa tạo ở `step-by-step-manual`).
- Khổ trình bày mong muốn (`Slide 16:9` gửi Teams hay `A4 dọc/ngang` để in).

## 3. Các bước xử lý (Steps)
1. Thiết kế bố cục 4 vùng rõ ràng trên 1 trang duy nhất:
   - **Vùng 1 (Trên cùng — Flow nhanh):** Tối đa 5–6 bước đánh số theo trục ngang.
   - **Vùng 2 (Trái — Phím tắt / Quy tắc vàng):** Các thao tác lặp lại nhiều nhất hoặc thông số chuẩn.
   - **Vùng 3 (Phải — Nên / Không nên - OK vs NG):** 3–4 cặp so sánh chống sai lỗi.
   - **Vùng 4 (Chân trang — Xử lý lỗi nhanh & Hỗ trợ):** 2–3 lỗi hay gặp nhất + đầu mối liên hệ.
2. Cắt bỏ toàn bộ giải thích lý thuyết; giữ câu chữ dạng động từ mệnh lệnh ngắn (≤ 10 từ/ý).
3. Đánh dấu `[CẦN XÁC NHẬN]` cho đầu mối liên hệ hoặc đường dẫn hệ thống chưa được cung cấp.

## 4. Mẫu kết quả (Output)
```markdown
## Quick Reference Card (1 Trang): [Tên quy trình / công cụ]
- **[LAYOUT]:** 1 trang chia 4 vùng (Header Flow | Trái: Thao tác chuẩn | Phải: OK vs NG | Footer: Lỗi hay gặp)

### 1. Luồng thao tác nhanh (5 bước)
`① [Bước 1]` → `② [Bước 2]` → `③ [Bước 3]` → `④ [Bước 4]` → `⑤ [Hoàn tất & Kiểm tra]`

### 2. Bảng Nên / Không nên (OK vs NG)
| ✅ NÊN LÀM (OK) | ❌ TRÁNH LÀM (NG) |
| :--- | :--- |
| [Thao tác đúng ngắn gọn] | [Lỗi hay mắc phải] |
| [Thao tác đúng ngắn gọn] | [Lỗi hay mắc phải] |

### 3. Xử lý nhanh lỗi hay gặp & Hỗ trợ
| Lỗi / Triệu chứng | Cách xử lý trong 30 giây |
| :--- | :--- |
| [Lỗi 1] | [Cách khắc phục] |
| [Lỗi 2] | [Cách khắc phục] |

- **Đầu mối hỗ trợ:** [CẦN XÁC NHẬN: Tên nhóm / Email / Kênh Teams] | **Phiên bản:** `Rev [X]`
```
