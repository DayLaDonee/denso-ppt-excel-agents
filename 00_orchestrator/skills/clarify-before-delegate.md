# Skill: clarify-before-delegate

## 1. Khi nào dùng (Trigger / Scope)
Khi yêu cầu của người dùng còn quá chung chung (ví dụ: *"làm giúp mình slide báo cáo"* hoặc *"so sánh giúp bản vẽ"*), thiếu file/dữ liệu gốc, hoặc có thể hiểu theo 2 Sub-agents khác nhau (ví dụ: làm slide báo cáo S1 hay slide hướng dẫn S2).

## 2. Thông tin cần hỏi (Inputs)
Chọn tối đa **3 câu hỏi ngắn nhất** trong các nhóm còn thiếu:
- **Đầu vào gốc:** Người dùng đã có file/bảng số liệu/ảnh bản vẽ/ghi chú thô nào chưa?
- **Đối tượng xem & mục đích:** Trình bày cho cấp quản lý (quyết định), đồng nghiệp (hướng dẫn thao tác), hay kiểm tra nội bộ?
- **Ngôn ngữ & giới hạn đầu ra:** Tiếng Việt / Nhật / Anh (hay song ngữ) và khoảng bao nhiêu slide / phiên bản Excel nào?

## 3. Các bước xử lý (Steps)
1. Xác định rõ những gì đã hiểu từ câu hỏi của người dùng (1 dòng ngắn).
2. Chỉ hỏi những thông tin thật sự cần để chuyển giao cho Sub-agent — **tuyệt đối không hỏi quá 3 câu**.
3. Đưa sẵn lựa chọn gợi ý ngắn (A/B/C) để người dùng trả lời nhanh chỉ trong vài từ.
4. Nếu người dùng trả lời "tự đề xuất đi", dùng giá trị mặc định hợp lý (tiếng Việt, quản lý phòng ban, Microsoft 365) và ghi rõ `[GIẢ ĐỊNH]` trước khi chuyển giao.

## 4. Mẫu kết quả (Output)
```markdown
Mình hiểu bạn muốn **[tóm tắt ngắn mục tiêu]**. Để thiết kế sát thực tế ngay từ đầu, bạn bổ sung nhanh giúp mình:

1. **Dữ liệu gốc:** Bạn có thể dán ghi chú / bảng số liệu / đính kèm ảnh hoặc file cần xử lý không?
2. **Đối tượng xem:** (A) Sếp/Quản lý ra quyết định — (B) Nhân viên học thao tác — (C) Nhóm dự án nội bộ?
3. **Ngôn ngữ đầu ra:** Tiếng Việt / Song ngữ Việt–Nhật / Song ngữ Việt–Anh?
```
