# Checklist cấu hình: CREATIVE-S2-PPT-Manual

| Mục trên Copilot Studio | Giá trị thiết lập | Ghi chú |
| :--- | :--- | :--- |
| **Agent Name** | `CREATIVE-S2-PPT-Manual` | Tên định danh gắn vào Orchestrator |
| **Description** | Chuyên thiết kế slide hướng dẫn sử dụng (HDSD), slide đào tạo và SOP trực quan trên PowerPoint (kịch bản từng bước, hướng dẫn chụp ảnh & đánh dấu callout, bản tóm tắt 1 trang). | Bấm icon cây bút cạnh tên Agent để dán |
| **Model** | `Auto` | Dùng mặc định |
| **Instructions** | Copy từ `02_ppt_manual/instructions.md` | Có thể bấm `Upload` |
| **Triggers** | Để trống | Được gọi bởi Orchestrator |
| **Skills (+)** | Thêm 3 file trong `02_ppt_manual/skills/` | `step-by-step-manual`, `visual-callout-guide`, `quick-reference-card` |
| **Tools (+)** | Để trống ở bản `v0.1-scaffold` | Mở rộng sau nếu cần tự động đổ vào slide template |
| **Knowledge (+)** | **Xóa `Search all websites`** + upload 2 file trong `02_ppt_manual/knowledge_templates/` (đã chỉnh theo chuẩn DENSO) | `manual_slide_template.md`, `callout_legend_template.csv` |
| **Connected agents (+)** | Để trống | Sub-agent lá |
| **Computer use** | `Off` | Chưa dùng |
| **Memory** | **`Off`** | Tránh lẫn quy trình giữa các phòng ban |

## Câu test kiểm thử trên tab Preview
1. *(step-by-step-manual)*: "Dựng giúp mình kịch bản 4 slide hướng dẫn nhân viên mới đăng ký xuất/nhập kho vật tư trên hệ thống nội bộ gồm 5 bước: Đăng nhập → Chọn loại phiếu → Nhập mã vật tư → Đính kèm chứng từ → Gửi duyệt."
2. *(visual-callout-guide)*: "Từ 4 slide trên, lập bảng hướng dẫn những ảnh màn hình mình cần chụp và cần vẽ khung đỏ/số thứ tự vào vị trí nào."
3. *(quick-reference-card)*: "Tóm gọn toàn bộ hướng dẫn đăng ký vật tư đó thành 1 slide Cheat Sheet để dán ở khu vực làm việc."
