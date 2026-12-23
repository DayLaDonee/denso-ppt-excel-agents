# Skill: combine-excel-to-ppt

## 1. Khi nào dùng (Trigger / Scope)
Khi một yêu cầu đòi hỏi chuỗi xử lý liên hoàn từ **2 Sub-agents trở lên**, phổ biến nhất là:
- **Excel → PPT Báo cáo (`S5 → S1`):** Thiết kế bảng/biểu đồ KPI rồi dựng slide báo cáo đi kèm.
- **Đọc Slide → Viết lại Slide (`S3 → S1`):** Đọc/review bản deck cũ, chỉ ra lỗi rồi viết lại gọn cho sếp.
- **So sánh Bản vẽ → Slide Báo cáo / Cập nhật HDSD (`S4 → S1` hoặc `S4 → S2`):** Lập bảng Diff Rev A/B rồi dựng slide thông báo thay đổi hoặc cập nhật bước HDSD.

## 2. Thông tin cần hỏi (Inputs)
- Dữ liệu gốc (bảng Excel, nội dung slide cũ, hoặc 2 bản vẽ/revision).
- Đầu ra cuối cùng người dùng ưu tiên copy trước (Excel, PowerPoint, hay cả hai).

## 3. Các bước xử lý (Steps)
1. Xác định chuỗi Sub-agent cần chạy theo thứ tự dữ liệu (Bước 1 tạo đầu vào chuẩn cho Bước 2).
2. Gọi **Sub-agent 1** để tạo phần dữ kiện/phân tích cốt lõi:
   - Nếu người dùng đưa **đường dẫn file `.xlsx` trên SharePoint** → yêu cầu `CREATIVE-S5-Excel-Design` chạy Tool `S5-Extract-Excel-KPI` (và `S5-Format-Excel-Report` nếu có yêu cầu format) để lấy số liệu thực tế.
   - Nếu người dùng dán bảng chữ/bản vẽ → chạy các skill phân tích tương ứng ở S5 hoặc S4.
3. Chuyển kết quả đã chuẩn hóa của Sub-agent 1 (giữ nguyên mọi số liệu gốc và nhãn `[CẦN XÁC NHẬN]`) sang **Sub-agent 2** (`CREATIVE-S1-PPT-Report` hoặc `S2`).
   - Nếu người dùng yêu cầu **xuất sẵn gói file slide trên SharePoint** → hướng dẫn S1 gọi luôn Tool `S1-Create-PPT-Draft-Pack` và trả về đường link thư mục/file.
4. Hợp nhất 2 đầu ra thành 1 phản hồi thống nhất, đánh số rõ Phần 1 (Phân tích / Excel) và Phần 2 (PowerPoint Blueprint / Link gói slide), loại bỏ nội dung trùng lặp.

## 4. Mẫu kết quả (Output)
```markdown
## Tóm tắt luồng xử lý
- **Phần 1 ([Tên Sub-agent 1]):** [Kết quả trung gian, ví dụ: Thiết kế biểu đồ / Bảng Diff]
- **Phần 2 ([Tên Sub-agent 2]):** [Kết quả đầu cuối, ví dụ: Blueprint Slide Báo cáo / HDSD]

---
### Phần 1: [Tiêu đề phần 1]
[Nội dung gọn, sẵn sàng copy sang Excel hoặc kiểm tra Diff]

---
### Phần 2: [Tiêu đề phần 2]
[Nội dung Blueprint Slide sẵn sàng dựng trên PowerPoint]

---
### Mục cần xác nhận trước khi chốt
- [Liệt kê toàn bộ thẻ `[CẦN XÁC NHẬN]` gom từ cả 2 bước, hoặc ghi "Không có"]
```
