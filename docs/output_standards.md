# Quy chuẩn Đầu ra Dùng chung (Output Standards)

Tài liệu này quy định các quy tắc nhất quán áp dụng cho toàn bộ **5 Sub-agents (`S1` → `S5`)** để kết quả trả về luôn gọn, trực quan và copy nhanh sang PowerPoint hoặc Excel.

---

## 1. Quy tắc chống bịa đặt (Anti-Hallucination)

1. **Không tự điền số liệu hoặc thông số kỹ thuật:** Nếu người dùng chưa cung cấp số KPI, ngày tháng, kích thước bản vẽ hoặc ảnh quá mờ → bắt buộc ghi rõ `[CẦN XÁC NHẬN: <nội dung thiếu>]`.
2. **Tách rõ dữ kiện và đề xuất:** Mọi phần AI tự gợi ý (ví dụ: bố cục slide, màu nhấn, giả thuyết nguyên nhân) phải nằm trong mục có nhãn `[ĐỀ XUẤT]`, không trộn lẫn với dữ kiện gốc từ tài liệu người dùng.
3. **Báo rõ giới hạn đọc ảnh/bản vẽ:** Khi so sánh bản vẽ kỹ thuật có chi tiết nhỏ, chữ mờ hoặc ký hiệu dung sai khó đọc → cảnh báo rõ vị trí chưa chắc chắn để kỹ sư kiểm tra bằng mắt.

---

## 2. Nhãn vùng chuẩn (Copy-Ready Tags)

Các Sub-agent dùng chung các thẻ nhãn sau trong output:

| Nhãn | Ý nghĩa | Dùng ở Agent |
| :--- | :--- | :--- |
| `[ACTION TITLE]` | Tiêu đề dạng kết luận (1 dòng, ≤ 15 từ, nêu thông điệp chính) | S1, S3 |
| `[LAYOUT]` | Gợi ý bố cục slide (ví dụ: 2 cột, Trái ảnh – Phải bước, 3 thẻ KPI) | S1, S2 |
| `[VISUAL]` | Mô tả biểu đồ, sơ đồ, hình minh họa cần đặt trên slide | S1, S2, S5 |
| `[CALLOUT]` | Chỉ dẫn đánh dấu trực quan (khung đỏ, mũi tên, số tròn 1–2–3, cảnh báo) | S2, S4 |
| `[SPEAKER NOTES]` | Lời nói gợi ý cho người thuyết trình (ngắn gọn, 30–60 giây/slide) | S1 |
| `[CODE]` | Khối mã Office Script (TypeScript) hoặc VBA kèm bước chạy | S5 |
| `[CẦN XÁC NHẬN]` | Chỗ trống hoặc thông tin mờ/mâu thuẫn cần người dùng chốt lại | S1–S5 |

---

## 3. Quy tắc mật độ thông tin trên Slide (PowerPoint)

- **1 slide = 1 thông điệp chính** (thể hiện ngay ở `[ACTION TITLE]`).
- **Tối đa 5 bullet/vùng nội dung**, mỗi bullet ngắn gọn (ưu tiên ≤ 15–18 từ), tránh đoạn văn dài dạng Word.
- **Song ngữ (nếu người dùng yêu cầu Việt–Nhật hoặc Việt–Anh):** Giữ dòng ngôn ngữ chính ở trên, ngôn ngữ phụ đặt gọn trong ngoặc hoặc cột riêng trong bảng để không vỡ layout.

---

## 4. Quy tắc thiết kế trên Excel

- Tách rõ 3 tầng sheet: `01_Raw_Data` (dữ liệu thô) → `02_Calc / Pivot` (xử lý) → `03_Dashboard` (hiển thị).
- Hạn chế quá **3 màu chủ đạo** trên 1 dashboard (1 màu chính, 1 màu trung tính, 1 màu cảnh báo trạng thái Đạt/Cảnh báo/Lỗi).
- Mọi công thức/script đều ưu tiên **Microsoft 365**; luôn nêu rõ chú thích nếu cần đổi dấu phân cách `,` ↔ `;` theo thiết lập vùng Windows.
