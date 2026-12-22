# Skill: impact-check

## 1. Khi nào dùng (Trigger / Scope)
Khi đã có danh sách thay đổi giữa Rev cũ và Rev mới (từ `compare-revisions`, `drawing-diff-matrix` hoặc do người dùng dán vào) và cần **đánh giá rủi ro tác động dây chuyền** đến sản xuất, chất lượng, vật tư và tài liệu liên quan trước khi áp dụng.

## 2. Thông tin cần hỏi (Inputs)
- Danh sách hoặc bảng Diff các thay đổi giữa 2 phiên bản.
- Bối cảnh áp dụng (sản phẩm đang sản xuất hàng loạt, giai đoạn thử mẫu, hay tài liệu hướng dẫn văn phòng).

## 3. Các bước xử lý (Steps)
1. Đối chiếu từng thay đổi với 6 nhóm hạng mục trong `impact_checklist_template.md`:
   - **Thiết kế & Thông số (Spec / Tolerance)**
   - **Vật tư & BOM (Material / Supplier / Part No.)**
   - **Thiết bị, Khuôn & Jig (Tooling / Machine Program)**
   - **Kiểm tra Chất lượng (QC / Inspection Standard / Gauge)**
   - **Tài liệu Hiện trường (SOP / HDSD / Work Instruction)**
   - **Đào tạo & Triển khai (Training / Tồn kho cũ — Cut-off)**
2. Đánh giá mức độ nghi ngờ tác động: **Cao (Cần kiểm tra ngay)** / **Trung bình (Cần xác nhận)** / **Thấp / Chưa thấy tác động**.
3. Tạo danh sách **Câu hỏi xác nhận bắt buộc** gửi các phòng ban liên quan (PE, QC, Purchasing, Production) để chốt trước khi chuyển đổi.

## 4. Mẫu kết quả (Output)
```markdown
## Đánh giá Tác động Thay đổi (Impact Check): [Mã tài liệu / Bản vẽ]

| Hạng mục kiểm tra | Mức tác động dự kiến | Lý do / Thay đổi liên quan | Phòng ban / Việc cần xác nhận |
| :--- | :---: | :--- | :--- |
| **Spec / Dung sai** | **Cao** | Siết dung sai tại mục `#2` (`±0.1` → `±0.05`) | PE / Đánh giá lại năng lực công đoạn (Cpk) |
| **BOM / Vật tư** | Thấp | Không ghi nhận thay đổi mã vật liệu | `[CẦN XÁC NHẬN]` nếu đổi nhà cung cấp |
| **Khuôn / Jig / Máy** | **Trung bình** | Thay đổi kích thước `12.0` → `12.5` | PE / Kiểm tra cần sửa jig hoặc chương trình CNC |
| **QC / Đo kiểm** | **Cao** | Thêm yêu cầu kiểm tra 100% tại Ghi chú `#4` | QC / Cập nhật tiêu chuẩn kiểm tra & dưỡng đo |
| **SOP / HDSD** | **Trung bình** | Cần cập nhật slide hướng dẫn thao tác & kiểm tra | Line Leader / Cập nhật SOP bản mới |
| **Tồn kho cũ & Cut-off** | **Trung bình** | Cần xác định xử lý bán thành phẩm theo `Rev A` | PC / Chốt ngày/lot áp dụng `Rev B` |

### Câu hỏi chốt nhanh trước khi ban hành
1. [Câu hỏi cụ thể 1 gắn với thay đổi mức Cao]
2. [Câu hỏi cụ thể 2 về xử lý tồn kho/ngày áp dụng]
```
