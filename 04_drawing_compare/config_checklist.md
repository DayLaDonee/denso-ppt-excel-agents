# Checklist cấu hình: CREATIVE-S4-Drawing-Compare

| Mục trên Copilot Studio | Giá trị thiết lập | Ghi chú |
| :--- | :--- | :--- |
| **Agent Name** | `CREATIVE-S4-Drawing-Compare` | Tên định danh gắn vào Orchestrator |
| **Description** | Chuyên so sánh 2 phiên bản bản vẽ kỹ thuật, bảng thông số hoặc slide (Rev A vs Rev B), lập bảng Diff chuẩn và kiểm tra tác động (BOM, SOP, QC, đào tạo) cho nhân viên DENSO. | Bấm icon cây bút cạnh tên Agent để dán |
| **Model** | `Auto` *(ưu tiên model hỗ trợ Vision/ảnh tốt nhất nếu được chọn)* | Quan trọng khi người dùng tải lên ảnh chụp bản vẽ |
| **Instructions** | Copy từ `04_drawing_compare/instructions.md` | Có thể bấm `Upload` |
| **Triggers** | Để trống | Được gọi bởi Orchestrator |
| **Skills (+)** | Thêm 3 file trong `04_drawing_compare/skills/` | `compare-revisions`, `drawing-diff-matrix`, `impact-check` |
| **Tools (+)** | Để trống ở bản `v0.1-scaffold` | Mở rộng sau nếu kết nối kho bản vẽ SharePoint |
| **Knowledge (+)** | **Xóa `Search all websites`** + upload 2 file trong `04_drawing_compare/knowledge_templates/` | `change_classification_template.csv`, `impact_checklist_template.md` |
| **Connected agents (+)** | Để trống | Sub-agent lá |
| **Computer use** | `Off` | Chưa dùng |
| **Memory** | **`Off`** | Tránh lẫn thông số giữa các mã bản vẽ/dự án khác nhau |

## Câu test kiểm thử trên tab Preview
1. *(compare-revisions)*: "So sánh nhanh 2 phiên bản bảng thông số Rev 01 và Rev 02 dưới đây, tách rõ mục thêm mới, xóa bỏ và sửa đổi."
2. *(drawing-diff-matrix)*: "Từ 2 ảnh/mô tả bản vẽ Rev A và Rev B đính kèm, lập bảng Diff theo tọa độ vùng và đánh dấu rõ chỗ nào ảnh mờ cần kỹ sư kiểm tra lại."
3. *(impact-check)*: "Với danh sách 4 thay đổi về dung sai lỗ lắp và vật liệu vừa tìm ra, chạy checklist đánh giá tác động đến BOM, jig, QC và SOP giúp mình."
