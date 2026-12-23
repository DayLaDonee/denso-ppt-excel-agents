# Checklist cấu hình: CREATIVE-S1-PPT-Report

| Mục trên Copilot Studio | Giá trị thiết lập | Ghi chú |
| :--- | :--- | :--- |
| **Agent Name** | `CREATIVE-S1-PPT-Report` | Tên định danh dùng khi gắn vào Orchestrator |
| **Description** | Chuyên thiết kế mạch báo cáo (storyline), blueprint chi tiết từng slide PowerPoint (Action Title, bố cục, biểu đồ, speaker notes) và rút gọn slide báo cáo cho cấp quản lý DENSO. | Bấm icon cây bút cạnh tên Agent để dán |
| **Model** | `Auto` | Dùng mặc định |
| **Instructions** | Copy từ `01_ppt_report/instructions.md` | Có thể bấm `Upload` |
| **Triggers** | Để trống | Được gọi bởi Orchestrator |
| **Skills (+)** | Thêm 3 file trong `01_ppt_report/skills/` | `build-storyline`, `design-slide-spec`, `rewrite-executive-deck` |
| **Tools (+)** | Gắn Agent Flow `S1-Create-PPT-Draft-Pack` (xem `01_ppt_report/tools/flow_create_ppt_draft_pack.md`) | Dùng `End user credentials`; tạo gói `.pptx` + `01_Slide_Outline.doc` trên SharePoint |
| **Knowledge (+)** | **Xóa `Search all websites`** + upload 2 file trong `01_ppt_report/knowledge_templates/` (đã điền chuẩn DENSO) | `report_storyline_templates.md`, `slide_brand_guidelines_template.md` |
| **Connected agents (+)** | Để trống | Sub-agent lá |
| **Computer use** | `Off` | Chưa dùng |
| **Memory** | **`Off`** | Tránh lẫn ngữ cảnh giữa các báo cáo khác nhau |

## Câu test kiểm thử trên tab Preview
1. *(build-storyline)*: "Mình cần báo cáo sếp về dự án rút ngắn thời gian lập báo cáo tuần từ 4 giờ xuống 1 giờ, chỉ có 10 phút thuyết trình. Lên giúp khung 5 slide."
2. *(design-slide-spec)*: "Dựng chi tiết slide số 2 và số 3 cho khung báo cáo trên, có gợi ý layout, biểu đồ và speaker notes."
3. *(rewrite-executive-deck)*: "Slide hiện tại có 12 dòng chữ giải thích nguyên nhân trễ tiến độ giao hàng, rút gọn giúp mình theo chuẩn executive slide."
4. *(Tool: `S1-Create-PPT-Draft-Pack`)*: "Xuất giúp mình gói slide nháp báo cáo đó lên SharePoint với tên `BaoCao_Kaizen_Q3`, kèm file outline để nhập vào PowerPoint."
