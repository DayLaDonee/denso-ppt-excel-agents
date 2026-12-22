# Checklist cấu hình: CREATIVE-O-Orchestrator

| Mục trên Copilot Studio | Giá trị thiết lập | Ghi chú |
| :--- | :--- | :--- |
| **Agent Name** | `CREATIVE-O-Orchestrator` | Tên hiển thị trên Teams/Web |
| **Description** | Trợ lý AI điều phối trung tâm cho các tác vụ sáng tạo PowerPoint & Excel tại DENSO (slide báo cáo, slide HDSD/SOP, đọc & review slide, so sánh bản vẽ/revision, thiết kế dashboard & tự động hóa Excel). | Bấm biểu tượng cây bút cạnh tên Agent để dán |
| **Model** | `Auto` | Dùng mặc định hoặc model cao nhất được cấp |
| **Instructions** | Copy từ `00_orchestrator/instructions.md` | Có thể bấm nút `Upload` |
| **Triggers** | Để trống (mặc định chat) | Mở rộng ở giai đoạn sau nếu cần |
| **Skills (+)** | Thêm 3 file trong `00_orchestrator/skills/` | `route-request`, `clarify-before-delegate`, `combine-excel-to-ppt` |
| **Tools (+)** | Để trống ở bản `v0.1-scaffold` | Chỉ nối Power Automate ở mốc `v0.3-tools` |
| **Knowledge (+)** | **Xóa `Search all websites`** | Không gắn tài liệu nặng trực tiếp tại Orchestrator |
| **Connected agents (+)** | Gắn đủ 5 Sub-agents (`CREATIVE-S1` → `CREATIVE-S5`) | Phải tạo và Publish 5 Sub-agents trước |
| **Computer use** | `Off` | Chưa dùng |
| **Memory** | **`On`** | Ghi nhớ phòng ban, ngôn ngữ mặc định và phong cách slide của người dùng |

## Bộ câu test kiểm thử trên tab Preview
1. *(Đơn lẻ S1)*: "Mình có 5 gạch đầu dòng kết quả Kaizen quý 3, giúp mình lên khung 4 slide báo cáo cho sếp Nhật (tiếng Việt + Action Title tiếng Anh)."
2. *(Đơn lẻ S2)*: "Tạo kịch bản slide hướng dẫn nhân viên mới cách nộp yêu cầu mượn phòng họp trên hệ thống nội bộ gồm 4 bước, có hướng dẫn chụp ảnh và khoanh đỏ."
3. *(Đơn lẻ S3)*: "Đọc đoạn nội dung 6 slide dưới đây, tóm tắt 3 ý chính trong 30 giây và chỉ ra slide nào bị quá tải chữ."
4. *(Đơn lẻ S4)*: "So sánh bảng thông số Rev A và Rev B dưới đây, lập bảng Diff và kiểm tra xem thay đổi này có ảnh hưởng đến BOM hay SOP không."
5. *(Liên hoàn S5 → S1)*: "Từ bảng số liệu tỷ lệ lỗi theo 4 dây chuyền 6 tháng qua, gợi ý thiết kế biểu đồ trên Excel rồi dựng luôn blueprint 2 slide báo cáo trình bày biểu đồ đó."
