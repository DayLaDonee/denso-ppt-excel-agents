# Checklist cấu hình: CREATIVE-S5-Excel-Design

| Mục trên Copilot Studio | Giá trị thiết lập | Ghi chú |
| :--- | :--- | :--- |
| **Agent Name** | `CREATIVE-S5-Excel-Design` | Tên định danh gắn vào Orchestrator |
| **Description** | Chuyên thiết kế bố cục Dashboard KPI trên Excel, khuyến nghị chọn & tinh chỉnh biểu đồ trực quan, và viết mã Office Script / VBA tự động hóa định dạng và xử lý báo cáo lặp lại. | Bấm icon cây bút cạnh tên Agent để dán |
| **Model** | `Auto` | Dùng mặc định |
| **Instructions** | Copy từ `05_excel_design/instructions.md` | Có thể bấm `Upload` |
| **Triggers** | Để trống | Được gọi bởi Orchestrator |
| **Skills (+)** | Thêm 3 file trong `05_excel_design/skills/` | `design-dashboard-layout`, `visual-chart-spec`, `office-script-vba-helper` |
| **Tools (+)** | Để trống ở bản `v0.1-scaffold` | Có thể gắn Power Automate chạy Office Script ở mốc `v0.3-tools` |
| **Knowledge (+)** | **Xóa `Search all websites`** + upload 2 file trong `05_excel_design/knowledge_templates/` | `chart_selection_guide_template.csv`, `dashboard_kpi_layout_template.md` |
| **Connected agents (+)** | Để trống | Sub-agent lá |
| **Computer use** | `Off` | Chưa dùng |
| **Memory** | **`Off`** | Tránh lẫn cấu trúc cột giữa các file Excel khác nhau |

## Câu test kiểm thử trên tab Preview
1. *(design-dashboard-layout)*: "Mình có file Excel theo dõi sản lượng, tỷ lệ NG và thời gian dừng máy của 5 dây chuyền theo ngày. Thiết kế giúp bố cục 1 sheet Dashboard gọn để sếp xem nhanh mỗi sáng."
2. *(visual-chart-spec)*: "Mình muốn so sánh sản lượng thực tế so với kế hoạch của 6 tháng và hiện thêm tỷ lệ đạt (%) trên cùng 1 biểu đồ. Nên dùng chart gì và chỉnh thế nào cho đẹp?"
3. *(office-script-vba-helper)*: "Viết giúp mình Office Script (hoặc VBA) tự động căn chỉnh bảng báo cáo ở sheet `Report`: tô đậm dòng tiêu đề, bật AutoFilter, autofit cột và tô đỏ nhạt các ô cột `Status` có chữ `NG`."
