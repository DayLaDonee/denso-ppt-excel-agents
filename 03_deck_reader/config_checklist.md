# Checklist cấu hình: CREATIVE-S3-Deck-Reader

| Mục trên Copilot Studio | Giá trị thiết lập | Ghi chú |
| :--- | :--- | :--- |
| **Agent Name** | `CREATIVE-S3-Deck-Reader` | Tên định danh gắn vào Orchestrator |
| **Description** | Chuyên đọc hiểu nhanh bộ slide PowerPoint dài, trích xuất bảng KPI & Action Items có dẫn chiếu số slide, và kiểm duyệt lỗi logic/mật độ chữ trước khi thuyết trình. | Bấm icon cây bút cạnh tên Agent để dán |
| **Model** | `Auto` | Dùng mặc định |
| **Instructions** | Copy từ `03_deck_reader/instructions.md` | Có thể bấm `Upload` |
| **Triggers** | Để trống | Được gọi bởi Orchestrator |
| **Skills (+)** | Thêm 3 file trong `03_deck_reader/skills/` | `summarize-deck`, `extract-kpi-actions`, `review-logic-clarity` |
| **Tools (+)** | Để trống ở bản `v0.1-scaffold` | Chưa cần tools |
| **Knowledge (+)** | **Xóa `Search all websites`** + upload `03_deck_reader/knowledge_templates/deck_review_checklist_template.csv` | Có thể bổ sung tiêu chí duyệt slide riêng của phòng ban |
| **Connected agents (+)** | Để trống | Sub-agent lá |
| **Computer use** | `Off` | Chưa dùng |
| **Memory** | **`Off`** | Tránh lẫn nội dung giữa các bộ slide khác nhau |

## Câu test kiểm thử trên tab Preview
1. *(summarize-deck)*: "Tóm tắt nội dung 8 slide báo cáo dự án dưới đây trong 30 giây, chỉ rõ 3 ý chính và điểm nào cần sếp duyệt."
2. *(extract-kpi-actions)*: "Trích xuất giúp mình toàn bộ chỉ số KPI và các đầu việc cần làm (PIC, hạn) từ bộ slide này kèm số trang."
3. *(review-logic-clarity)*: "Kiểm tra giúp mình bản nháp 5 slide này trước khi họp: có chỗ nào số liệu đá nhau, tiêu đề thiếu kết luận hoặc quá nhiều chữ không?"
