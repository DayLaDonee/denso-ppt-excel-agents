# Skill: route-request

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng gửi một yêu cầu rõ mục tiêu, có đủ dữ liệu đầu vào tối thiểu và khớp trực tiếp với năng lực của **1 Sub-agent** trong danh sách `Connected agents`.

## 2. Thông tin cần hỏi (Inputs)
Không hỏi thêm nếu đã đủ ý định chính và dữ liệu gốc. Nếu thiếu dữ liệu bắt buộc, chuyển sang skill `clarify-before-delegate`.

## 3. Các bước xử lý (Steps)
1. Đối chiếu yêu cầu với bảng định tuyến sau:
   - **Tạo / viết lại slide báo cáo, đề xuất, thuyết trình quản lý** → `CREATIVE-S1-PPT-Report`
   - **Tạo slide hướng dẫn sử dụng (HDSD), đào tạo, SOP, cheat sheet** → `CREATIVE-S2-PPT-Manual`
   - **Đọc nhanh, tóm tắt, trích xuất KPI/Action Items hoặc review slide có sẵn** → `CREATIVE-S3-Deck-Reader`
   - **So sánh 2 phiên bản bản vẽ kỹ thuật, tài liệu hoặc slide (Rev A vs Rev B)** → `CREATIVE-S4-Drawing-Compare`
   - **Thiết kế Dashboard Excel, chọn biểu đồ, Conditional Formatting, viết Office Script / VBA** → `CREATIVE-S5-Excel-Design`
2. Chuẩn bị gói ngữ cảnh ngắn gọn gửi cho Sub-agent gồm: mục tiêu, đối tượng xem, ngôn ngữ đầu ra (nếu có) và nguyên văn dữ liệu/file người dùng cung cấp.
3. Nhận kết quả từ Sub-agent, kiểm tra nhanh xem có đúng định dạng và có giữ nguyên nhãn `[CẦN XÁC NHẬN]` nếu thiếu dữ liệu không.
4. Trả kết quả sạch, gọn cho người dùng (không thêm văn bản rườm rà).

## 4. Mẫu kết quả (Output)
```markdown
[Kết quả trực tiếp từ Sub-agent đã chọn — giữ nguyên cấu trúc bảng và nhãn vùng]

---
**Bước tiếp theo gợi ý:** [1 câu ngắn gợi ý hành động kế tiếp, ví dụ: "Bạn muốn mình chuyển bảng này sang blueprint slide báo cáo không?"]
```
